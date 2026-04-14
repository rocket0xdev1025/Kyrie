!(function i(n, a, r) {
  function l(t, e) {
    if (!a[t]) {
      if (!n[t]) {
        var o = "function" == typeof require && require;
        if (!e && o) return o(t, !0);
        if (s) return s(t, !0);
        throw (
          (((e = new Error("Cannot find module '" + t + "'")).code =
            "MODULE_NOT_FOUND"),
          e)
        );
      }
      (o = a[t] = { exports: {} }),
        n[t][0].call(
          o.exports,
          function (e) {
            return l(n[t][1][e] || e);
          },
          o,
          o.exports,
          i,
          n,
          a,
          r
        );
    }
    return a[t].exports;
  }
  for (
    var s = "function" == typeof require && require, e = 0;
    e < r.length;
    e++
  )
    l(r[e]);
  return l;
})(
  {
    1: [
      function (e, t, o) {
        "use strict";
        Object.defineProperty(o, "__esModule", { value: !0 }),
          (o.default = void 0);
        var n = i(e("../common/_loading")),
          a = i(e("../common/_section_scroll_animation")),
          r = i(e("../common/_lottie_obj"));
        function i(e) {
          return e && e.__esModule ? e : { default: e };
        }
        function l(e, t) {
          for (var o = 0; o < t.length; o++) {
            var i = t[o];
            (i.enumerable = i.enumerable || !1),
              (i.configurable = !0),
              "value" in i && (i.writable = !0),
              Object.defineProperty(e, i.key, i);
          }
        }
        var s,
          c,
          e = (function () {
            function e() {
              if (this instanceof e) throw new Error("this class is static");
              throw new TypeError("Cannot call a class as a function");
            }
            var t, o, i;
            return (
              (t = e),
              (i = [
                {
                  key: "init",
                  value: function () {
                    var e = this;
                    if (this.initialized) return !1;
                    (this.initialized = !0),
                      n.default.setCallback(function () {
                        a.default.init(
                          document.querySelectorAll(".js--scroll__trigger")
                        ),
                          n.default.hide(),
                          e.registEvents(),
                          setTimeout(function () {
                            $(".loading").remove();
                          }, 2e3);
                      }),
                      n.default.init(),
                      r.default.init();
                    var t = {
                      bgmBtn: $("[data-bgm]"),
                      loadTrigger: $("[data-bgm], [data-se]"),
                      bgmVolume: 1,
                      isSP_Enable_Bgm: !0,
                      bgmLoopType: "single",
                    };
                    this.soundObj = new SOUND_CONTROL(t);
                  },
                },
                { key: "registEvents", value: function () {} },
              ]),
              (o = null) && l(t.prototype, o),
              i && l(t, i),
              Object.defineProperty(t, "prototype", { writable: !1 }),
              e
            );
          })();
        (o.default = e),
          (c = !(o = "initialized")),
          o in (s = e)
            ? Object.defineProperty(s, o, {
                value: c,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (s[o] = c),
          e.init();
      },
      {
        "../common/_loading": 5,
        "../common/_lottie_obj": 6,
        "../common/_section_scroll_animation": 9,
      },
    ],
    2: [
      function (e, t, o) {
        "use strict";
        function n(e, t) {
          for (var o = 0; o < t.length; o++) {
            var i = t[o];
            (i.enumerable = i.enumerable || !1),
              (i.configurable = !0),
              "value" in i && (i.writable = !0),
              Object.defineProperty(e, i.key, i);
          }
        }
        Object.defineProperty(o, "__esModule", { value: !0 }),
          (o.default = void 0);
        var i,
          a,
          r = (function () {
            function e() {
              if (this instanceof e) throw new Error("this class is static");
              throw new TypeError("Cannot call a class as a function");
            }
            var t, o, i;
            return (
              (t = e),
              (i = [
                {
                  key: "init",
                  value: function () {
                    if (this.initialized) return !1;
                    (this.initialized = !0), this.registEvents();
                  },
                },
                {
                  key: "registEvents",
                  value: function () {
                    $(document).on("click", ".cwc-accept-button", function () {
                      $(".top-news__x--list > *").remove(),
                        $(".top-news__x--list").append(
                          '<a class="twitter-timeline" href="https://twitter.com/KyrieAndTerra?ref_src=twsrc%5Etfw">Tweets by KyrieAndTerra</a><script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>'
                        );
                    });
                  },
                },
              ]),
              (o = null) && n(t.prototype, o),
              i && n(t, i),
              Object.defineProperty(t, "prototype", { writable: !1 }),
              e
            );
          })();
        (o.default = r),
          (a = !(o = "initialized")),
          o in (i = r)
            ? Object.defineProperty(i, o, {
                value: a,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (i[o] = a),
          r.init();
      },
      {},
    ],
    3: [
      function (e, t, o) {
        "use strict";
        function n(e, t) {
          for (var o = 0; o < t.length; o++) {
            var i = t[o];
            (i.enumerable = i.enumerable || !1),
              (i.configurable = !0),
              "value" in i && (i.writable = !0),
              Object.defineProperty(e, i.key, i);
          }
        }
        Object.defineProperty(o, "__esModule", { value: !0 }),
          (o.default = void 0);
        var i,
          a,
          r = (function () {
            function e() {
              if (this instanceof e) throw new Error("this class is static");
              throw new TypeError("Cannot call a class as a function");
            }
            var t, o, i;
            return (
              (t = e),
              (i = [
                {
                  key: "init",
                  value: function () {
                    if (this.initialized) return !1;
                    (this.initialized = !0), this.registEvents();
                  },
                },
                {
                  key: "registEvents",
                  value: function () {
                    window.addEventListener(
                      "scroll",
                      function (e) {
                        window.pageYOffset >=
                        2 * document.querySelector(".header").clientHeight
                          ? document
                              .querySelector(".header")
                              .classList.add("js--hide")
                          : document
                              .querySelector(".header")
                              .classList.remove("js--hide");
                      },
                      !1
                    );
                  },
                },
              ]),
              (o = null) && n(t.prototype, o),
              i && n(t, i),
              Object.defineProperty(t, "prototype", { writable: !1 }),
              e
            );
          })();
        (o.default = r),
          (a = !(o = "initialized")),
          o in (i = r)
            ? Object.defineProperty(i, o, {
                value: a,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (i[o] = a),
          r.init();
      },
      {},
    ],
    4: [
      function (e, t, o) {
        "use strict";
        var i = document.querySelector(".header-lang"),
          n = document.querySelector(".header-lang__option");
        i.addEventListener("click", function () {
          n.classList.toggle("js-show");
        });
      },
      {},
    ],
    5: [
      function (e, t, o) {
        "use strict";
        function n(e, t) {
          for (var o = 0; o < t.length; o++) {
            var i = t[o];
            (i.enumerable = i.enumerable || !1),
              (i.configurable = !0),
              "value" in i && (i.writable = !0),
              Object.defineProperty(e, i.key, i);
          }
        }
        function i(e, t, o) {
          t in e
            ? Object.defineProperty(e, t, {
                value: o,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (e[t] = o);
        }
        Object.defineProperty(o, "__esModule", { value: !0 }),
          (o.default = void 0);
        var a = (function () {
          function e() {
            if (!(this instanceof e))
              throw new TypeError("Cannot call a class as a function");
          }
          var t, o, i;
          return (
            (t = e),
            (i = [
              {
                key: "init",
                value: function () {
                  this.registEvents();
                },
              },
              {
                key: "registEvents",
                value: function () {
                  var e = this;
                  window.addEventListener(
                    "load",
                    function () {
                      e.callbackEvent
                        ? (e.callbackEvent(), (e.callbackEvent = null))
                        : e.target.classList.add("js--hide");
                    },
                    !1
                  );
                },
              },
              {
                key: "setCallback",
                value: function (e) {
                  this.callbackEvent = e || null;
                },
              },
              {
                key: "hide",
                value: function () {
                  this.target && this.target.classList.add("js--hide");
                },
              },
            ]),
            (o = null) && n(t.prototype, o),
            i && n(t, i),
            Object.defineProperty(t, "prototype", { writable: !1 }),
            e
          );
        })();
        i((o.default = a), "callbackEvent", void 0),
          i(a, "target", document.querySelectorAll(".loading")[0]);
      },
      {},
    ],
    6: [
      function (e, t, o) {
        "use strict";
        function n(e, t) {
          for (var o = 0; o < t.length; o++) {
            var i = t[o];
            (i.enumerable = i.enumerable || !1),
              (i.configurable = !0),
              "value" in i && (i.writable = !0),
              Object.defineProperty(e, i.key, i);
          }
        }
        function i(e, t, o) {
          t in e
            ? Object.defineProperty(e, t, {
                value: o,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (e[t] = o);
        }
        Object.defineProperty(o, "__esModule", { value: !0 }),
          (o.default = void 0);
        var a = (function () {
          function e() {
            if (this instanceof e) throw new Error("this class is static");
            throw new TypeError("Cannot call a class as a function");
          }
          var t, o, i;
          return (
            (t = e),
            (i = [
              {
                key: "init",
                value: function () {
                  if (this.initialized) return !1;
                  (this.initialized = !0), this.lottieReady();
                },
              },
              {
                key: "lottieReset",
                value: function () {
                  0 < this.lottieObj.length &&
                    ((this.lottieObj = []), this.lottieReady());
                },
              },
              {
                key: "lottieReady",
                value: function () {
                  for (
                    var l = this,
                      s = document.querySelectorAll(".js--lottie"),
                      e = 0;
                    e < s.length;
                    e++
                  )
                    !(function (e) {
                      var t = s[e].getAttribute("data-lottie-file-name"),
                        o =
                          (DEVICE.isSp &&
                            s[e].getAttribute("data-lottie-sp-file-name") &&
                            (t = s[e].getAttribute("data-lottie-sp-file-name")),
                          (s[e].dataset.lottieid = e),
                          "true" === s[e].getAttribute("data-full-screen")),
                        i = "true" === s[e].getAttribute("data-loop"),
                        n = "true" === s[e].getAttribute("data-auto"),
                        a = "true" === s[e].getAttribute("data-load-play"),
                        i = {
                          container: s[e],
                          renderer: "svg",
                          loop: i,
                          autoplay: n,
                          path: "/assets/data/json/".concat(t),
                          name: "test",
                        },
                        r =
                          (o &&
                            (i.rendererSettings = {
                              preserveAspectRatio: "xMidYMid slice",
                            }),
                          bodymovin.loadAnimation(i));
                      (r.isCompleted = !1),
                        a && (r.loadPLay = !0),
                        l.lottieObj.push(r),
                        r.addEventListener(
                          "complete",
                          function () {
                            r.isCompleted = !0;
                          },
                          !1
                        ),
                        "true" === s[e].getAttribute("data-hover") &&
                          DEVICE.isPc &&
                          (s[e].closest(".js--lottie__trigger") &&
                            s[e]
                              .closest(".js--lottie__trigger")
                              .addEventListener(
                                "mouseenter",
                                function (e) {
                                  e = e.target
                                    .querySelector(".js--lottie")
                                    .getAttribute("data-lottieid");
                                  l.lottieObj[e].isPaused &&
                                    l.lottieObj[e].playSegments([0, 60], !0);
                                },
                                !1
                              ),
                          s[e].addEventListener(
                            "mouseenter",
                            function (e) {
                              e = e.target.getAttribute("data-lottieid");
                              l.lottieObj[e].isPaused &&
                                l.lottieObj[e].playSegments([0, 60], !0);
                            },
                            !1
                          ));
                    })(e);
                },
              },
              {
                key: "startLottieAnimations",
                value: function (e) {
                  for (
                    var t,
                      o,
                      i =
                        1 < arguments.length &&
                        void 0 !== arguments[1] &&
                        arguments[1],
                      n = 0;
                    n < e.length;
                    n++
                  )
                    (e[n].classList.contains("js--lottie__played") && !i) ||
                      ((t = e[n].dataset.lottieid),
                      (o = e[n].dataset.delay),
                      e[n].classList.add("js--lottie__played"),
                      this.lottiePlay(t, o));
                },
              },
              {
                key: "lottiePlay",
                value: function (e) {
                  var t = this,
                    o =
                      1 < arguments.length && void 0 !== arguments[1]
                        ? arguments[1]
                        : 0;
                  this.lottieObj[e] &&
                    (0 < o
                      ? setTimeout(function () {
                          t.lottieObj[e].play();
                        }, o)
                      : this.lottieObj[e].play());
                },
              },
              {
                key: "lottieStop",
                value: function (e) {
                  this.lottieObj[e] && this.lottieObj[e].goToAndStop(0);
                },
              },
              {
                key: "initLottieAnimations",
                value: function (e, t) {
                  for (var o = 0; o < e.length; o++) {
                    var i = e[o].dataset.lottieid;
                    $(e[o]).hasClass("chara-modal--frame-parts") ||
                      $(e[o])
                        .find("g")
                        .each(function () {
                          "1" === $(this).attr("opacity") &&
                            $(this).attr("opacity", "0");
                        }),
                      this.lottieObj[i].goToAndStop(-1);
                  }
                },
              },
              {
                key: "lottieLoadPLay",
                value: function () {
                  for (var e = 0; e < this.lottieObj.length; e++)
                    this.lottieObj[e].loadPLay && this.lottiePlay(e);
                },
              },
            ]),
            (o = null) && n(t.prototype, o),
            i && n(t, i),
            Object.defineProperty(t, "prototype", { writable: !1 }),
            e
          );
        })();
        i((o.default = a), "initialized", !1), i(a, "lottieObj", []);
      },
      {},
    ],
    7: [
      function (e, t, o) {
        "use strict";
        var i = document.querySelector("#news"),
          n = document.querySelector("#world"),
          a = document.querySelector("#character"),
          r = document.querySelector("#system"),
          l = document.querySelectorAll(".header-list__title"),
          s =
            (l.forEach(function (t) {
              t.addEventListener("click", function (e) {
                e.preventDefault(),
                  c.classList.remove("js-show"),
                  t == l[0]
                    ? window.parent.document.documentElement.classList.contains(
                        "top"
                      )
                      ? window.scroll({
                          top: i.offsetTop,
                          left: 0,
                          behavior: "smooth",
                        })
                      : (window.location.href =
                          window.location.origin + l[0].getAttribute("href"))
                    : t == l[1]
                    ? window.parent.document.documentElement.classList.contains(
                        "top"
                      )
                      ? window.scroll({
                          top: n.offsetTop,
                          left: 0,
                          behavior: "smooth",
                        })
                      : (window.location.href =
                          window.location.origin + l[1].getAttribute("href"))
                    : t == l[2]
                    ? window.parent.document.documentElement.classList.contains(
                        "top"
                      )
                      ? window.scroll({
                          top: a.offsetTop,
                          left: 0,
                          behavior: "smooth",
                        })
                      : (window.location.href =
                          window.location.origin + l[2].getAttribute("href"))
                    : t == l[3] &&
                      (window.parent.document.documentElement.classList.contains(
                        "top"
                      )
                        ? window.scroll({
                            top: r.offsetTop,
                            left: 0,
                            behavior: "smooth",
                          })
                        : (window.location.href =
                            window.location.origin +
                            l[3].getAttribute("href")));
              });
            }),
            document.querySelector(".header-menu")),
          c = document.querySelector(".header-modal");
        document.querySelector(".header-menu__open");
        s.addEventListener("click", function () {
          c.classList.toggle("js-show"), s.classList.toggle("js-show");
        });
      },
      {},
    ],
    8: [
      function (e, t, o) {
        "use strict";
        var i = document.querySelector(".footer-spec__scrolltop"),
          n = document.querySelector(".common-main");
        i.addEventListener("click", function () {
          window.scroll({ top: n.offsetTop, left: 0, behavior: "smooth" });
        });
      },
      {},
    ],
    9: [
      function (e, t, o) {
        "use strict";
        Object.defineProperty(o, "__esModule", { value: !0 }),
          (o.default = void 0);
        var c =
          (e = e("../manager/_scroll_manager")) && e.__esModule
            ? e
            : { default: e };
        function n(e, t) {
          for (var o = 0; o < t.length; o++) {
            var i = t[o];
            (i.enumerable = i.enumerable || !1),
              (i.configurable = !0),
              "value" in i && (i.writable = !0),
              Object.defineProperty(e, i.key, i);
          }
        }
        function i(e, t, o) {
          t in e
            ? Object.defineProperty(e, t, {
                value: o,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (e[t] = o);
        }
        e = (function () {
          function e() {
            if (this instanceof e) throw new Error("this class is static");
            throw new TypeError("Cannot call a class as a function");
          }
          var t, o, i;
          return (
            (t = e),
            (i = [
              {
                key: "init",
                value: function (e) {
                  if (this.initialized) return !1;
                  (this.initialized = !0),
                    c.default.init(),
                    this.addTarget(e),
                    this.regiseEvents();
                },
              },
              {
                key: "regiseEvents",
                value: function () {
                  var e = this;
                  window.addEventListener(
                    "scroll",
                    function () {
                      c.default.isScrolling || e.checkSectionEvents();
                    },
                    !1
                  ),
                    window.addEventListener(
                      "resize",
                      function () {
                        c.default.isScrolling || e.checkSectionEvents();
                      },
                      !1
                    );
                },
              },
              {
                key: "removeEvents",
                value: function () {
                  $(window).on("off");
                },
              },
              {
                key: "addTarget",
                value: function (e) {
                  if (e)
                    for (var t = 0; t < e.length; t++) this.target.push(e[t]);
                },
              },
              {
                key: "removeTarget",
                value: function () {
                  0 < this.target.length && (this.target = []);
                },
              },
              {
                key: "checkSectionEvents",
                value: function () {
                  for (var e = 0; e < this.target.length; e++) {
                    var t,
                      o = this.target[e];
                    if (
                      c.default.scrollTop >=
                      c.default.scrollTop +
                        o.getBoundingClientRect().top -
                        c.default.scrollTrigger
                    )
                      if (
                        (o.classList.add("js--anime"),
                        !o.querySelector(".top-feature__video") ||
                          (!(t = o.querySelector(
                            ".top-feature__video"
                          )).classList.contains("js--started") &&
                            t.classList.contains("js--ready") &&
                            (t.play(),
                            t.classList.remove("js--ready"),
                            t.classList.add("js--started"))),
                        o.classList.contains("top-chara") &&
                          !o.classList.contains("js--ready"))
                      ) {
                        o.classList.add("js--ready");
                        for (
                          var i = $(
                              ".top-chara__kvmain > .top-chara__kvmain-item"
                            ).find("img"),
                            n = $(
                              ".top-chara__kvmain > .top-chara__kvmain-item"
                            ).find("source"),
                            a = 0;
                          a < i.length;
                          a++
                        ) {
                          var r = i.eq(a).attr("data-src");
                          r && i.eq(a).attr("src", r);
                        }
                        for (var l = 0; l < n.length; l++) {
                          var s = n.eq(l).attr("data-srcset");
                          s && n.eq(l).attr("srcset", s);
                        }
                      }
                    c.default.scrollTop >=
                      document.body.scrollHeight - window.innerHeight - 200 &&
                      o.classList.add("js--anime");
                  }
                },
              },
            ]),
            (o = null) && n(t.prototype, o),
            i && n(t, i),
            Object.defineProperty(t, "prototype", { writable: !1 }),
            e
          );
        })();
        i((o.default = e), "target", []), i(e, "initialized", !1);
      },
      { "../manager/_scroll_manager": 10 },
    ],
    10: [
      function (e, t, o) {
        "use strict";
        function n(e, t) {
          for (var o = 0; o < t.length; o++) {
            var i = t[o];
            (i.enumerable = i.enumerable || !1),
              (i.configurable = !0),
              "value" in i && (i.writable = !0),
              Object.defineProperty(e, i.key, i);
          }
        }
        function i(e, t, o) {
          t in e
            ? Object.defineProperty(e, t, {
                value: o,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (e[t] = o);
        }
        Object.defineProperty(o, "__esModule", { value: !0 }),
          (o.default = void 0);
        var a = (function () {
          function e() {
            if (this instanceof e) throw new Error("this class is static");
            throw new TypeError("Cannot call a class as a function");
          }
          var t, o, i;
          return (
            (t = e),
            (i = [
              {
                key: "init",
                value: function () {
                  if (this.initialized) return !1;
                  (this.initialized = !0),
                    (jQuery.easing.easeInOutQuart = function (e, t, o, i, n) {
                      return (t /= n / 2) < 1
                        ? (i / 2) * t * t * t * t + o
                        : (-i / 2) * ((t -= 2) * t * t * t - 2) + o;
                    }),
                    (this.$scrollObj = $("body, html")),
                    this.registEvents();
                },
              },
              {
                key: "scrollTo",
                value: function (e, t, o) {
                  var i = this;
                  if (this.isScrolling) return !1;
                  o = o || this.DEFAULT_SCROLL_DURATION;
                  (this.callbackEvent = t || null),
                    (this.isScrolling = !0),
                    $("body, html")
                      .stop()
                      .animate({ scrollTop: e }, o, "swing", function () {
                        (-1 !== i.ua.indexOf("ipod") &&
                          -1 !== i.ua.indexOf("iphone") &&
                          -1 !== i.ua.indexOf("android")) ||
                          i.scrollEnd();
                      }),
                    (-1 === this.ua.indexOf("ipod") &&
                      -1 === this.ua.indexOf("iphone") &&
                      -1 === this.ua.indexOf("android")) ||
                      setTimeout(function () {
                        i.scrollEnd();
                      }, o);
                },
              },
              {
                key: "scrollEnd",
                value: function () {
                  (this.isScrolling = !1),
                    $(window).trigger("scroll"),
                    this.callbackEvent &&
                      (this.callbackEvent(), (this.callbackEvent = null));
                },
              },
              {
                key: "registEvents",
                value: function () {
                  var e = this;
                  window.addEventListener(
                    "scroll",
                    function () {
                      (e.scrollTop = window.pageYOffset),
                        (e.scrollLeft = window.pageXOffset);
                    },
                    !1
                  ),
                    window.addEventListener(
                      "resize",
                      function () {
                        e.updateScrollTrigger(), e.updateDocumentHeight();
                      },
                      !1
                    ),
                    this.updateScrollTrigger();
                },
              },
              {
                key: "updateDocumentHeight",
                value: function () {
                  this.documentHeight =
                    document.documentElement.scrollHeight ||
                    document.body.scrollHeight;
                },
              },
              {
                key: "updateScrollTrigger",
                value: function () {
                  this.scrollTrigger =
                    ($(window).width(), $(window).height() / 2);
                },
              },
            ]),
            (o = null) && n(t.prototype, o),
            i && n(t, i),
            Object.defineProperty(t, "prototype", { writable: !1 }),
            e
          );
        })();
        i((o.default = a), "ua", navigator.userAgent.toLowerCase()),
          i(a, "$scrollObj", ""),
          i(a, "initialized", !1),
          i(a, "scrollTop", 0),
          i(a, "scrollLeft", 0),
          i(
            a,
            "documentHeight",
            document.documentElement.scrollHeight || document.body.scrollHeight
          ),
          i(a, "isScrolling", !1),
          i(a, "callbackEvent", void 0),
          i(a, "scrollTrigger", 0),
          i(a, "DEFAULT_SCROLL_DURATION", 600);
      },
      {},
    ],
    11: [
      function (e, t, o) {
        "use strict";
        e("./common/_menu"),
          e("./common/_language"),
          e("./common/_header"),
          e("./common/_scroll_top");
        document.documentElement.classList.contains("top")
          ? (e("./top/_news"),
            e("./top/_system"),
            e("./top/_chara"),
            e("./top/_modal"),
            e("./top/_world"),
            e("./top/_common"),
            e("./common/_cookie"))
          : e("./common/_common");
      },
      {
        "./common/_common": 1,
        "./common/_cookie": 2,
        "./common/_header": 3,
        "./common/_language": 4,
        "./common/_menu": 7,
        "./common/_scroll_top": 8,
        "./top/_chara": 12,
        "./top/_common": 13,
        "./top/_modal": 14,
        "./top/_news": 15,
        "./top/_system": 16,
        "./top/_world": 17,
      },
    ],
    12: [
      function (e, t, o) {
        "use strict";
        new Swiper(".top-chara__nav--container", {
          slidesPerView: "auto",
          watchSlidesProgress: !0,
          scrollbar: {
            el: ".swiper-scrollbar.top-chara__nav--scrollbar",
            hide: !1,
            draggable: !0,
          },
          breakpoints: {
            751: {
              freeMode: !0,
              navigation: {
                nextEl: ".swiper-button-next.top-chara__nav--next",
                prevEl: ".swiper-button-prev.top-chara__nav--prev",
              },
            },
          },
        });
        var i = "click";
        function n(e) {
          var t = $(".top-chara__kvmain-item.selected").index(
            ".top-chara__kvmain-item"
          );
          (t = (t += e) < 0 ? $(".top-chara__kvmain-item").length - 1 : t) >
            $(".top-chara__kvmain-item").length - 1 && (t = 0),
            $(".top-chara__nav--main li, .top-chara__nav--sidechara")
              .eq(t)
              .trigger(i);
        }
        $(document).on(
          i,
          ".top-chara__nav--main li, .top-chara__nav--sidechara",
          function () {
            var e = $(
              ".top-chara__nav--main li, .top-chara__nav--sidechara"
            ).index(this);
            $(
              ".top-chara__kvmain > .top-chara__kvmain-item.selected"
            ).removeClass("selected"),
              $(".top-chara__kvmain > .top-chara__kvmain-item")
                .eq(e)
                .addClass("selected"),
              DEVICE.isSp &&
                $("body, html")
                  .stop()
                  .animate({ scrollTop: $("#character").offset().top }, 400);
          }
        ),
          $(document).on(i, ".top-chara__prev", function () {
            n(-1);
          }),
          $(document).on(i, ".top-chara__next", function () {
            n(1);
          }),
          new Hammer(document.querySelector(".top-chara__kvmain")).on(
            "swipeleft",
            function (e) {
              n(1);
            }
          ),
          new Hammer(document.querySelector(".top-chara__kvmain")).on(
            "swiperight",
            function (e) {
              n(-1);
            }
          );
      },
      {},
    ],
    13: [
      function (e, t, o) {
        "use strict";
        Object.defineProperty(o, "__esModule", { value: !0 }),
          (o.default = void 0);
        var r = i(e("../common/_loading")),
          l = i(e("../common/_section_scroll_animation")),
          s = i(e("../common/_lottie_obj"));
        function i(e) {
          return e && e.__esModule ? e : { default: e };
        }
        function n(e, t) {
          for (var o = 0; o < t.length; o++) {
            var i = t[o];
            (i.enumerable = i.enumerable || !1),
              (i.configurable = !0),
              "value" in i && (i.writable = !0),
              Object.defineProperty(e, i.key, i);
          }
        }
        var a,
          c,
          e = (function () {
            function e() {
              if (this instanceof e) throw new Error("this class is static");
              throw new TypeError("Cannot call a class as a function");
            }
            var t, o, i;
            return (
              (t = e),
              (i = [
                {
                  key: "init",
                  value: function () {
                    var e,
                      t,
                      o,
                      i,
                      n = this;
                    if (this.initialized) return !1;
                    (this.initialized = !0),
                      r.default.setCallback(function () {
                        var e;
                        l.default.init(
                          document.querySelectorAll(".js--scroll__trigger")
                        ),
                          r.default.hide(),
                          n.registEvents(),
                          document
                            .querySelector(".top-mv")
                            .classList.add("js--loadend"),
                          setTimeout(function () {
                            $(".loading").remove();
                          }, 2e3),
                          setTimeout(function () {
                            $(".top-movie__area-setting").YTPlayer();
                            var e = $(
                              ".top-feature__gameplay--iframe iframe"
                            ).attr("data-src");
                            $(".top-feature__gameplay--iframe iframe").attr(
                              "src",
                              e
                            );
                          }, 200),
                          location.hash &&
                            (e = document.querySelector(
                              "".concat(location.hash)
                            )) &&
                            e.classList.contains("js--scroll__trigger") &&
                            e.classList.add("js--anime");
                      }),
                      r.default.init(),
                      s.default.init(),
                      (e = document.querySelector(".top-feature__video")),
                      (t = document.querySelector(".top-feature__video-bg")),
                      (a = DEVICE.isChrome
                        ? "/assets/data/movie/pc.webm"
                        : "/assets/data/movie/pc.mov"),
                      DEVICE.isSp &&
                        (a = DEVICE.isAndroid
                          ? "/assets/data/movie/sp.webm"
                          : "/assets/data/movie/sp.mov"),
                      (o = DEVICE.isPc
                        ? "/assets/data/movie/bg_pc.mp4"
                        : "/assets/data/movie/bg_sp.mp4"),
                      e.classList.add("js--ready"),
                      (e.src = a),
                      (t.src = o),
                      t.play(),
                      (i = 0),
                      e.addEventListener("ended", function () {
                        i++, (e.currentTime = 0 === i ? 0 : 1.1), e.play();
                      });
                    var a = {
                      bgmBtn: $("[data-bgm]"),
                      loadTrigger: $("[data-bgm], [data-se]"),
                      bgmVolume: 1,
                      isSP_Enable_Bgm: !0,
                      bgmLoopType: "single",
                    };
                    (this.soundObj = new SOUND_CONTROL(a)),
                      $(window).on("vdo-open", function () {
                        n.soundObj.bgmObj[n.soundObj.nowBgmID].volume = 0;
                      }),
                      $(window).on("vdo-close", function () {
                        n.soundObj.bgmObj[n.soundObj.nowBgmID].volume = 1;
                      });
                  },
                },
                { key: "registEvents", value: function () {} },
              ]),
              (o = null) && n(t.prototype, o),
              i && n(t, i),
              Object.defineProperty(t, "prototype", { writable: !1 }),
              e
            );
          })();
        (o.default = e),
          (c = !(o = "initialized")),
          o in (a = e)
            ? Object.defineProperty(a, o, {
                value: c,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (a[o] = c),
          e.init();
      },
      {
        "../common/_loading": 5,
        "../common/_lottie_obj": 6,
        "../common/_section_scroll_animation": 9,
      },
    ],
    14: [
      function (e, t, o) {
        "use strict";
        var i = $(".top-modal__vdo"),
          n = $(".top-world__modal");
        $(document).on("click", ".top-movie__play", function () {
          i.addClass("js-show");
          var e = $(".top-modal__vdo--iframe iframe").data("src");
          $(".top-modal__vdo--iframe iframe").attr("src", e),
            $("body").css("overflow-y", "hidden"),
            $(window).trigger("vdo-open");
        }),
          $(".top-modal__vdo--close").on("click", function () {
            i.removeClass("js-show"),
              $("body").css("overflow-y", "auto"),
              $(".top-modal__vdo--iframe iframe").attr("src", ""),
              $(window).trigger("vdo-close");
          }),
          $(".top-world__modal--close").on("click", function () {
            n.removeClass("js-show"), $("body").css("overflow-y", "auto");
          }),
          $(".top-world__modal").on("click", function (e) {
            $(e.target).closest(
              ".top-world__modal--content, .top-world__modal--close, .top-world__modal--next, .top-world__modal--prev"
            ).length <= 0 && $(".top-world__modal--close").trigger("click");
          }),
          document.addEventListener(
            "visibilitychange",
            function () {
              var e;
              "hidden" === document.visibilityState &&
                ((e = "pauseVideo"),
                $("#popup-youtube")[0].contentWindow.postMessage(
                  '{"event":"command","func":"' + e + '","args":""}',
                  "*"
                ));
            },
            !1
          );
      },
      {},
    ],
    15: [
      function (e, t, o) {
        "use strict";
        $.ajax({
          url: "/assets/data/json/news.json",
          type: "GET",
          dataType: "json",
        })
          .done(function (e) {
            for (var t = e.data, o = 0; o < t.length; o++) {
              var i = '<li class="top-news__item--txt">'.concat(
                t[o].title,
                "</li>"
              );
              "" !== t[o].url &&
                (i = '<li class="top-news__item--txt"><a href="'
                  .concat(t[o].url, '">')
                  .concat(t[o].title, "</a></li>")),
                $(".top-news__list").append(
                  '\n    <ul class="top-news__item">\n      <li class="top-news__item--txt"><span class="top-news__item--type">'
                    .concat(t[o].category, "</span>")
                    .concat(t[o].date, "</li>\n      ")
                    .concat(i, "\n    </ul>\n    ")
                );
            }
          })
          .fail(function (e) {});
      },
      {},
    ],
    16: [
      function (e, t, o) {
        "use strict";
        new Swiper(".top-system__swiper", {
          slidesPerView: "auto",
          centeredSlides: !0,
          clickable: !0,
          loop: !0,
          pagination: { el: ".swiper-pagination" },
          navigation: {
            nextEl: ".swiper-button-next.top-system__swiper--next",
            prevEl: ".swiper-button-prev.top-system__swiper--prev",
          },
        });
      },
      {},
    ],
    17: [
      function (e, t, o) {
        "use strict";
        document.querySelectorAll(".top-world__tag--item"),
          document.querySelectorAll(".top-world__modal--item"),
          document.querySelector(".top-world__modal--next"),
          document.querySelector(".top-world__modal--prev");
        function i(e) {
          var t = $(".top-world__modal--item.selected"),
            t = $(".top-world__modal--item").index(t);
          (t = (t += e) > $(".top-world__modal--item").length - 1 ? 0 : t) <
            0 && (t = $(".top-world__modal--item").length - 1),
            $(".top-world__modal--item.selected").removeClass("selected"),
            $(".top-world__modal--item").eq(t).addClass("selected");
        }
        $(".top-world__tag--item").on("click", function (e) {
          var t = $(".top-world__tag--item").index(this);
          $(".top-world__modal").addClass("js-show"),
            $(".top-world__modal--item.selected").removeClass("selected"),
            $(".top-world__modal--item").eq(t).addClass("selected");
        }),
          $(".top-world__modal--next").on("click", function () {
            i(1);
          }),
          $(".top-world__modal--prev").on("click", function () {
            i(-1);
          });
      },
      {},
    ],
  },
  {},
  [11]
);
