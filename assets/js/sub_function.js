$.ajax({
  url: "/assets/data/json/en_news.json",
  type: "GET",
  dataType: "json",
})
  .done(function (result) {
    var data = result.data;

    for (var i = 0; i < data.length; i++) {
      var title = '<li class="top-news__item--txt">'.concat(
        data[i].title,
        "</li>"
      );

      if (data[i].url !== "") {
        title = '<li class="top-news__item--txt"><a href="'
          .concat(data[i].url, '">')
          .concat(data[i].title, "</a></li>");
      }

      $(".en_top-news__list").append(
        '\n    <ul class="top-news__item">\n      <li class="top-news__item--txt"><span class="top-news__item--type">'
          .concat(data[i].category, "</span>")
          .concat(data[i].date, "</li>\n      ")
          .concat(title, "\n    </ul>\n    ")
      );
    }
  })
  .fail(function (data) {});

$.ajax({
  url: "/assets/data/json/th_news.json",
  type: "GET",
  dataType: "json",
})
  .done(function (result) {
    var data = result.data;

    for (var i = 0; i < data.length; i++) {
      var title = '<li class="top-news__item--txt">'.concat(
        data[i].title,
        "</li>"
      );

      if (data[i].url !== "") {
        title = '<li class="top-news__item--txt"><a href="'
          .concat(data[i].url, '">')
          .concat(data[i].title, "</a></li>");
      }

      $(".th_top-news__list").append(
        '\n    <ul class="top-news__item">\n      <li class="top-news__item--txt"><span class="top-news__item--type">'
          .concat(data[i].category, "</span>")
          .concat(data[i].date, "</li>\n      ")
          .concat(title, "\n    </ul>\n    ")
      );
    }
  })
  .fail(function (data) {});
