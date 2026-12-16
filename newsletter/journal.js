function element(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

function dateLabel(post) {
  const date = element("time", new Date(post.date).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Paris"
  }));
  date.dateTime = post.date;
  return date;
}

function renderStory(post) {
  const article = element("article");
  article.className = "story";
  article.append(dateLabel(post), element("h1", post.title));
  for (const block of post.blocks) {
    if (block.type === "text") {
      article.append(element("p", block.text));
    } else {
      const figure = element("figure");
      const photo = element("img");
      photo.src = block.src;
      photo.alt = block.alt || "";
      figure.append(photo);
      if (block.caption) figure.append(element("figcaption", block.caption));
      article.append(figure);
    }
  }
  return article;
}

function showNewsletter() {
  const main = document.getElementById("journal");
  const posts = window.newsletterPosts;
  const current = posts.find(post => "#" + post.id === location.hash);
  main.replaceChildren();
  document.title = (current?.title || "Newsletter") + " | Pelinsu Sahin";
  if (current) {
    const back = element("a", "← All posts");
    back.href = "#archive";
    main.append(renderStory(current), back);
  } else {
    const header = element("div");
    header.className = "archive-heading";
    const graphic = element("img");
    graphic.src = "mosaic-window.png";
    graphic.alt = "";
    header.append(element("h1", "Newsletter"), graphic);
    main.append(header);
    if (!posts.length) main.append(element("p", "The first issue is coming soon."));
    for (const post of posts) {
      const link = element("a");
      link.className = "entry";
      link.href = "#" + post.id;
      const info = element("div");
      info.append(dateLabel(post), element("h2", post.title));
      link.append(info);
      const cover = post.blocks.find(block => block.type === "image");
      if (cover) {
        const img = element("img");
        img.alt = "";
        img.src = cover.src;
        link.append(img);
      }
      main.append(link);
    }
  }
  window.scrollTo(0, 0);
}

if (document.getElementById("journal")) {
  window.addEventListener("hashchange", showNewsletter);
  showNewsletter();
}
