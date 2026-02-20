import Text "mo:core/Text";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";



actor {
  // Article data model
  type Article = {
    id : Nat;
    title : Text;
    content : Text;
    author : Text;
    publishDate : Time.Time;
    category : Text;
    isPublished : Bool;
  };

  // Video data model
  type Video = {
    id : Nat;
    title : Text;
    description : Text;
    author : Text;
    youtubeUrl : Text;
    publishDate : Time.Time;
    category : Text;
    isPublished : Bool;
  };

  var nextArticleId = 1;
  let articles = Map.empty<Nat, Article>();
  let videos = Map.empty<Nat, Video>();

  // User profile data model
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  // Access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile management functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Article management functions
  public shared ({ caller }) func createArticle(title : Text, content : Text, author : Text, category : Text) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create articles");
    };

    let article : Article = {
      id = nextArticleId;
      title;
      content;
      author;
      publishDate = 0;
      category;
      isPublished = false;
    };

    articles.add(nextArticleId, article);
    nextArticleId += 1;
    article.id;
  };

  public shared ({ caller }) func updateArticle(id : Nat, title : Text, content : Text, author : Text, category : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update articles");
    };

    switch (articles.get(id)) {
      case (null) { Runtime.trap("Article not found") };
      case (?article) {
        let updatedArticle : Article = {
          id;
          title;
          content;
          author;
          category;
          publishDate = article.publishDate;
          isPublished = article.isPublished;
        };
        articles.add(id, updatedArticle);
      };
    };
  };

  public shared ({ caller }) func deleteArticle(id : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete articles");
    };

    if (not articles.containsKey(id)) {
      Runtime.trap("Article not found");
    };

    articles.remove(id);
  };

  public shared ({ caller }) func publishArticle(id : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can publish articles");
    };

    switch (articles.get(id)) {
      case (null) { Runtime.trap("Article not found") };
      case (?article) {
        let updatedArticle = {
          article with
          isPublished = true;
          publishDate = Time.now();
        };
        articles.add(id, updatedArticle);
      };
    };
  };

  // Article Query functions
  public query ({ caller }) func getArticle(id : Nat) : async ?Article {
    switch (articles.get(id)) {
      case (null) { null };
      case (?article) {
        // Only admins can view unpublished articles
        if (not article.isPublished and not AccessControl.isAdmin(accessControlState, caller)) {
          null;
        } else {
          ?article;
        };
      };
    };
  };

  public query ({ caller }) func getAllPublishedArticles() : async [Article] {
    let publishedArticles = articles.values().toArray().filter(func(article) { article.isPublished });
    publishedArticles;
  };

  public query ({ caller }) func getArticlesByCategory(category : Text) : async [Article] {
    let filteredArticles = articles.values().toArray().filter(
      func(article) { article.isPublished and article.category == category }
    );
    filteredArticles;
  };

  // Video Management Functionality

  public shared ({ caller }) func createVideo(title : Text, youtubeUrl : Text, description : Text, author : Text, category : Text) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create videos");
    };

    let video : Video = {
      id = nextArticleId;
      title;
      description;
      author;
      youtubeUrl;
      publishDate = Time.now();
      category;
      isPublished = false;
    };

    videos.add(nextArticleId, video);
    nextArticleId += 1;
    video.id;
  };

  public shared ({ caller }) func updateVideo(id : Nat, title : Text, youtubeUrl : Text, description : Text, author : Text, category : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update videos");
    };

    switch (videos.get(id)) {
      case (null) { Runtime.trap("Video not found") };
      case (?video) {
        let updatedVideo : Video = {
          id;
          title;
          description;
          author;
          youtubeUrl;
          category;
          publishDate = video.publishDate;
          isPublished = video.isPublished;
        };
        videos.add(id, updatedVideo);
      };
    };
  };

  public shared ({ caller }) func deleteVideo(id : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete videos");
    };

    if (not videos.containsKey(id)) {
      Runtime.trap("Video not found");
    };

    videos.remove(id);
  };

  public shared ({ caller }) func publishVideo(id : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can publish videos");
    };

    switch (videos.get(id)) {
      case (null) { Runtime.trap("Video not found") };
      case (?video) {
        let updatedVideo = {
          video with
          isPublished = true;
          publishDate = Time.now();
        };
        videos.add(id, updatedVideo);
      };
    };
  };

  // Video Query functions
  public query ({ caller }) func getVideo(id : Nat) : async ?Video {
    switch (videos.get(id)) {
      case (null) { null };
      case (?video) {
        if (not video.isPublished and not AccessControl.isAdmin(accessControlState, caller)) {
          null;
        } else {
          ?video;
        };
      };
    };
  };

  public query ({ caller }) func getAllPublishedVideos() : async [Video] {
    let publishedVideos = videos.values().toArray().filter(func(video) { video.isPublished });
    publishedVideos;
  };

  public query ({ caller }) func getVideosByCategory(category : Text) : async [Video] {
    let filteredVideos = videos.values().toArray().filter(
      func(video) { video.isPublished and video.category == category }
    );
    filteredVideos;
  };
};
