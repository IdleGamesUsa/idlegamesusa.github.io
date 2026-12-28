/* Dolan MK Season 1 - shared logic. Reads window.LEAGUE from data.js. */
(function () {
  "use strict";
  var L = window.LEAGUE;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function teamByName(name) {
    for (var i = 0; i < L.teams.length; i++) if (L.teams[i].name === name) return L.teams[i];
    return { name: name, teamName: name, color: "#888" };
  }

  function slug(track) {
    return track.toLowerCase().replace(/'/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  // Track thumbnail. If the image is missing, a colored placeholder with the track name is shown.
  function thumb(track, cls) {
    return '<img class="thumb ' + (cls || "") + '" src="images/tracks/' + slug(track) + '.jpg" alt="' + esc(track) +
      '" loading="lazy" width="400" height="225" data-track="' + esc(track) + '" onerror="MK.thumbFallback(this)">';
  }
  function thumbFallback(img) {
    var d = document.createElement("div");
    d.className = img.className + " placeholder";
    d.textContent = img.getAttribute("data-track") || "";
    img.replaceWith(d);
  }

  function isPlayed(r) { return r.winner !== null && r.winner !== undefined && r.winner !== ""; }

  // Work out every team's record from the results in data.js.
  function standings() {
    var s = L.scoring || { pointsPerWin: 1, pointsPerLoss: 0 };
    var rows = L.teams.map(function (t, i) {
      return { team: t, order: i, played: 0, wins: 0, losses: 0, points: 0, scheduled: 0 };
    });
    function row(name) { for (var i = 0; i < rows.length; i++) if (rows[i].team.name === name) return rows[i]; return null; }
    var problems = [];
    L.schedule.forEach(function (w) {
      w.races.forEach(function (r, idx) {
        var ra = row(r.a), rb = row(r.b);
        if (ra) ra.scheduled++;
        if (rb) rb.scheduled++;
        if (!isPlayed(r)) return;
        if (r.winner !== r.a && r.winner !== r.b) {
          problems.push("Week " + w.week + ", race " + (idx + 1) + ': winner "' + r.winner + '" is not one of the racers.');
          return;
        }
        var win = row(r.winner), lose = r.winner === r.a ? rb : ra;
        win.played++; win.wins++; win.points += Number(s.pointsPerWin) || 0;
        lose.played++; lose.losses++; lose.points += Number(s.pointsPerLoss) || 0;
      });
    });
    rows.forEach(function (x) { x.pct = x.played ? x.wins / x.played : 0; });
    rows.sort(function (a, b) {
      return b.points - a.points || b.wins - a.wins || b.pct - a.pct || a.order - b.order;
    });
    var rank = 0;
    rows.forEach(function (x, i) {
      var p = rows[i - 1];
      if (i === 0 || x.points !== p.points || x.wins !== p.wins || x.pct !== p.pct) rank = i + 1;
      x.rank = rank;
    });
    return { rows: rows, problems: problems };
  }

  function recordFor(name) {
    var rows = standings().rows;
    for (var i = 0; i < rows.length; i++) if (rows[i].team.name === name) return rows[i];
    return null;
  }

  function fmtPoints(n) { return Number.isInteger(n) ? String(n) : n.toFixed(1); }
  function fmtPct(x) { return Math.round(x * 100) + "%"; }

  function pill(name) {
    var t = teamByName(name);
    return '<span class="pill"><span class="dot" style="background:' + esc(t.color) + '"></span>' + esc(t.teamName) + "</span>";
  }

  // ---------- Standings page ----------
  function renderStandings() {
    var body = document.getElementById("standings-body");
    if (!body) return;
    var st = standings();
    var medals = { 1: "gold", 2: "silver", 3: "bronze" };
    var anyPlayed = st.rows.some(function (r) { return r.played > 0; });
    body.innerHTML = st.rows.map(function (r) {
      var medal = anyPlayed ? (medals[r.rank] || "") : "";
      var t = r.team;
      var label = (t.teamName !== "Team " + t.name && t.teamName !== t.name) ? "<small>" + esc(t.name) + "</small>" : "";
      return "<tr>" +
        '<td><span class="rank ' + medal + '">' + r.rank + "</span></td>" +
        '<td class="team-col"><span class="team-name"><span class="dot" style="background:' + esc(t.color) + '"></span><span>' + esc(t.teamName) + label + "</span></span></td>" +
        '<td class="num">' + r.played + "</td>" +
        '<td class="num">' + r.wins + "</td>" +
        '<td class="num">' + r.losses + "</td>" +
        '<td class="num">' + fmtPct(r.pct) + "</td>" +
        '<td class="num pts">' + fmtPoints(r.points) + "</td>" +
        "</tr>";
    }).join("");

    var s = L.scoring;
    var note = document.getElementById("points-note");
    if (note) {
      var w = Number(s.pointsPerWin), l = Number(s.pointsPerLoss);
      note.innerHTML = "<strong>How points work:</strong> a race win is worth " + w + " point" + (w === 1 ? "" : "s") +
        " and a loss is worth " + l + " point" + (l === 1 ? "" : "s") +
        ". Teams are sorted by points, then wins, then win %. Teams that are still tied share a rank.";
    }
    var total = 0, played = 0;
    L.schedule.forEach(function (wk) { wk.races.forEach(function (r) { total++; if (isPlayed(r)) played++; }); });
    var set = function (id, v) { var el = document.getElementById(id); if (el) el.textContent = v; };
    set("stat-teams", L.teams.length);
    set("stat-weeks", L.schedule.length);
    set("stat-races", total);
    set("stat-played", played + " / " + total);
    showProblems(st.problems);
  }

  function showProblems(problems) {
    var el = document.getElementById("data-problems");
    if (!el) return;
    if (!problems.length) { el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = "<strong>Check data.js:</strong> " + problems.map(esc).join(" ");
  }

  // ---------- Teams page ----------
  function renderTeams() {
    var grid = document.getElementById("team-grid");
    if (!grid) return;
    var st = standings();
    grid.innerHTML = L.teams.map(function (t) {
      var r = recordFor(t.name);
      var upcoming = [];
      L.schedule.forEach(function (w) {
        w.races.forEach(function (race) {
          if ((race.a === t.name || race.b === t.name) && !isPlayed(race)) {
            upcoming.push({ week: w.week, race: race, opp: race.a === t.name ? race.b : race.a });
          }
        });
      });
      var show = upcoming.slice(0, 5);
      var list = show.length ? show.map(function (u) {
        return "<li>" + thumb(u.race.track) +
          '<div class="info"><div class="wk">Week ' + u.week + "</div>" +
          '<div class="vs">vs ' + esc(teamByName(u.opp).teamName) + "</div>" +
          '<div class="trk">' + esc(u.race.track) + "</div></div></li>";
      }).join("") : '<li><div class="info">All races played. Great season!</div></li>';
      var more = upcoming.length > show.length
        ? '<a class="more-link" href="schedule.html?team=' + encodeURIComponent(t.name) + '">See all ' + upcoming.length + " upcoming races →</a>"
        : '<a class="more-link" href="schedule.html?team=' + encodeURIComponent(t.name) + '">See full schedule →</a>';
      return '<article class="card team-card">' +
        '<div class="top" style="background:' + esc(t.color) + '">' +
        '<div class="avatar" aria-hidden="true">' + esc(t.name.charAt(0)) + "</div>" +
        "<div><h2>" + esc(t.teamName) + '</h2><div class="member">Racer: ' + esc(t.name) + " · Rank #" + r.rank + "</div></div></div>" +
        '<div class="body">' +
        '<div class="record-row">' +
        '<div><div class="v">' + r.wins + "–" + r.losses + '</div><div class="l">Record</div></div>' +
        '<div><div class="v">' + r.played + " / " + r.scheduled + '</div><div class="l">Played</div></div>' +
        '<div><div class="v">' + fmtPoints(r.points) + '</div><div class="l">Points</div></div>' +
        "</div>" +
        "<h3>Upcoming races</h3>" +
        '<ul class="race-list">' + list + "</ul>" + more +
        "</div></article>";
    }).join("");
    showProblems(st.problems);
  }

  // ---------- Schedule page ----------
  function renderSchedule() {
    var root = document.getElementById("schedule-list");
    if (!root) return;
    var teamSel = document.getElementById("filter-team");
    var weekSel = document.getElementById("filter-week");
    var countEl = document.getElementById("filter-count");

    teamSel.innerHTML = '<option value="">All teams</option>' + L.teams.map(function (t) {
      return '<option value="' + esc(t.name) + '">' + esc(t.teamName) + "</option>";
    }).join("");
    weekSel.innerHTML = '<option value="">All weeks</option>' + L.schedule.map(function (w) {
      return '<option value="' + w.week + '">Week ' + w.week + "</option>";
    }).join("");

    var params = new URLSearchParams(location.search);
    if (L.teams.some(function (t) { return t.name === params.get("team"); })) teamSel.value = params.get("team");
    if (params.get("week")) weekSel.value = params.get("week");

    function draw() {
      var team = teamSel.value, week = weekSel.value, shown = 0;
      var html = "";
      L.schedule.forEach(function (w) {
        if (week && String(w.week) !== week) return;
        var races = w.races.map(function (r, i) { return { r: r, n: i + 1 }; }).filter(function (x) {
          return !team || x.r.a === team || x.r.b === team;
        });
        if (!races.length) return;
        shown += races.length;
        html += '<section class="card week"><div class="week-head"><h2>Week ' + w.week + "</h2><span>Monday – Sunday · " +
          races.length + " race" + (races.length === 1 ? "" : "s") + "</span></div>";
        races.forEach(function (x) {
          var r = x.r;
          var result = isPlayed(r)
            ? (r.winner === r.a || r.winner === r.b
              ? '<span class="badge win">🏆 ' + esc(teamByName(r.winner).teamName) + " wins</span>"
              : '<span class="badge pending">Check result</span>')
            : '<span class="badge pending">Not played yet</span>';
          html += '<div class="race-row">' +
            '<div class="rn">' + x.n + "</div>" +
            '<div class="thumbwrap">' + thumb(r.track) + "</div>" +
            '<div class="track">' + esc(r.track) + "</div>" +
            '<div class="matchup">' + pill(r.a) + '<span class="vs-word">vs</span>' + pill(r.b) + "</div>" +
            '<div class="result">' + result + "</div>" +
            "</div>";
        });
        html += "</section>";
      });
      root.innerHTML = html || '<p class="note">No races match those filters.</p>';
      if (countEl) countEl.textContent = "Showing " + shown + " race" + (shown === 1 ? "" : "s");
    }
    teamSel.addEventListener("change", draw);
    weekSel.addEventListener("change", draw);
    draw();
    showProblems(standings().problems);
  }

  window.MK = { thumbFallback: thumbFallback, standings: standings };

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-title]").forEach(function (el) { el.textContent = L.title; });
    renderStandings();
    renderTeams();
    renderSchedule();
  });
})();
