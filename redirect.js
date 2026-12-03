"use strict";
const path = location.pathname.split("/").pop();
const pages = ["index.html", "adattar.html", "naplo.html", "eredmeny.html", "modszer.html", "kutatasi-program.html"];
const target = pages.includes(path) && path !== "index.html" ? path : "";
location.replace("https://hampg.github.io/helyrajz/" + target + location.search + location.hash);
