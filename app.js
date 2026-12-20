(() => {
  const config = window.WEDDING_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const names = Array.isArray(config.names) && config.names.length >= 2 ? config.names : ["Alex", "Sofia"];
  const weddingDate = new Date((config.date || "2027-07-18") + "T00:00:00");
  const day = weddingDate.getDate();
  const month = weddingDate.toLocaleDateString("en", { month: "long" });
  const year = weddingDate.getFullYear();
  const fullNames = names[0] + " & " + names[1];
  const formattedDate = String(day).padStart(2, "0") + " · " + month.toUpperCase() + " · " + year;
  document.title = fullNames + " — Wedding Invitation";
  $("brandInitials").textContent = names[0][0] + " · " + names[1][0];
  $("nameOne").textContent = names[0];
  $("nameTwo").textContent = names[1];
  $("heroDate").textContent = formattedDate;
  $("signature").textContent = fullNames;
  $("dateDay").textContent = String(day).padStart(2, "0");
  $("dateMonth").textContent = month.toUpperCase();
  $("dateYear").textContent = year;
  $("footerNames").innerHTML = names.map(n => n.replace(/[&<>"]/g, "")).join(" <i>&</i> ").toUpperCase();
  $("footerDate").textContent = formattedDate;
  $("rsvpDeadline").textContent = config.rsvpDeadline || "1 June " + year;

  const setText = (id, value) => { if (value) $(id).textContent = value; };
  const setPlace = (id, value) => { if (value) $(id).textContent = value; };
  setText("ceremonyTime", config.ceremonyTime);
  setPlace("ceremonyPlace", config.ceremonyPlace);
  setText("partyTime", config.partyTime);
  setPlace("partyPlace", config.partyPlace);
  if (config.ceremonyMap) $("ceremonyMap").href = config.ceremonyMap;
  if (config.partyMap) $("partyMap").href = config.partyMap;

  const dateLabel = $("heroLocation");
  if (config.heroLocation) dateLabel.textContent = config.heroLocation;

  function configureVideo(videoId, mp4Id, webmId, mp4, webm, poster, fallbackId) {
    const video = $(videoId);
    const fallback = $(fallbackId);
    if (poster) video.poster = poster;
    if (webm) $(webmId).src = webm;
    if (mp4) $(mp4Id).src = mp4;
    if (!mp4 && !webm) {
      video.remove();
      return;
    }
    video.addEventListener("loadeddata", () => {
      video.classList.add("is-ready");
      if (fallback) fallback.hidden = true;
    }, { once: true });
    video.addEventListener("error", () => {
      video.classList.remove("is-ready");
      if (fallback) fallback.hidden = false;
    });
    video.load();
    if (videoId === "heroVideo") video.play().catch(() => {});
  }
  configureVideo("heroVideo", "heroMp4", "heroWebm", config.heroVideo, config.heroVideoWebm, config.heroPoster, "heroFallback");
  configureVideo("danceVideo", "danceMp4", "danceWebm", config.danceVideo, config.danceVideoWebm, config.dancePoster, "danceFallback");

  const timeline = $("timeline");
  (Array.isArray(config.schedule) ? config.schedule : []).forEach((item) => {
    const article = document.createElement("article");
    article.className = "timeline-item";
    const time = document.createElement("time");
    time.textContent = item.time || "";
    const details = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = item.title || "";
    const description = document.createElement("p");
    description.textContent = item.description || "";
    details.append(title, description);
    article.append(time, details);
    timeline.append(article);
  });

  const gallery = $("galleryGrid");
  const galleryItems = Array.isArray(config.gallery) ? config.gallery.filter(item => item && item.src) : [];
  if (galleryItems.length) {
    gallery.replaceChildren();
    galleryItems.forEach((item) => {
      const figure = document.createElement("figure");
      if (item.type === "video") {
        const video = document.createElement("video");
        video.src = item.src;
        video.controls = true;
        video.playsInline = true;
        video.preload = "metadata";
        figure.append(video);
      } else {
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt || "A moment from the wedding story";
        img.loading = "lazy";
        figure.append(img);
      }
      gallery.append(figure);
    });
  }

  function updateCountdown() {
    const diff = weddingDate.getTime() - Date.now();
    if (diff <= 0) {
      $("days").textContent = "♡";
      $("hours").textContent = "00";
      $("minutes").textContent = "00";
      return;
    }
    $("days").textContent = String(Math.floor(diff / 86400000)).padStart(3, "0");
    $("hours").textContent = String(Math.floor(diff % 86400000 / 3600000)).padStart(2, "0");
    $("minutes").textContent = String(Math.floor(diff % 3600000 / 60000)).padStart(2, "0");
  }
  updateCountdown();
  window.setInterval(updateCountdown, 60000);

  $("rsvpForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!config.rsvpEmail) {
      $("formNote").textContent = "Add the couple's RSVP email in config.js to receive replies.";
      return;
    }
    const attendance = data.get("attendance") === "yes" ? "Joyfully accepts" : "Regretfully declines";
    const subject = encodeURIComponent("Wedding RSVP — " + data.get("name"));
    const body = encodeURIComponent(
      "Name: " + data.get("name") + "\nEmail: " + data.get("email") +
      "\nAttendance: " + attendance + "\nGuests: " + data.get("guests") +
      "\nMessage: " + (data.get("message") || "—")
    );
    $("formNote").textContent = "Opening your email app…";
    window.location.href = "mailto:" + config.rsvpEmail + "?subject=" + subject + "&body=" + body;
  });

  $("shareButton").addEventListener("click", async () => {
    const data = { title: document.title, text: "Join us to celebrate " + fullNames + "!", url: location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(location.href);
        $("shareButton").textContent = "LINK COPIED ✓";
      }
    } catch (error) {
      if (error.name !== "AbortError") $("shareButton").textContent = "SHARE UNAVAILABLE";
    }
  });
})();
