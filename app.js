const setItemActive = entries => {
  entries.forEach(entry => {
    entry.target.classList.toggle("active", entry.isIntersecting);
  });
};

const options = {
  rootMargin: "200px",
  threshold: 0.2
};

const observer = new IntersectionObserver(setItemActive, options);

//ページタイトルを監視
const titleMessage = document.querySelector(".title");
if (titleMessage) observer.observe(titleMessage);


//ループ処理
document.querySelectorAll("section.content").forEach((sec, idx) => {
  const h2                 = sec.querySelector("h2");
  const h3                 = sec.querySelector("h3");
  const imgWrap            = sec.querySelector(".img-wrap");
  const imgMain            = imgWrap.querySelector(".img");
  const headingContainer   = sec.querySelector(".heading-container");

  //<h3> の直下に一枚画像を挿入
  const imgName = sec.dataset.img || `${idx + 1}.png`;
  const imgSingle = document.createElement("img");
  imgSingle.src     = `./images/${imgName}`;
  imgSingle.alt     = h3.textContent.trim().slice(0, 30);
  imgSingle.loading = "lazy";
  imgSingle.classList.add("below-h3-image");
  if (headingContainer) {
    headingContainer.appendChild(imgSingle);
    observer.observe(imgSingle);
  }
  //ここで幅を半分に設定
  imgSingle.style.width = "200px";
  imgSingle.style.height = "auto";
  const isOdd   = idx % 2 === 0;
  const leftPos = isOdd ? "5%" : "40%";

  if (h2) {
    h2.style.left = leftPos;
    observer.observe(h2);
  }
  if (h3) {
    h3.style.left = leftPos;
    observer.observe(h3);
  }
  const mainFile = sec.dataset.main || `${idx + 1}.jpg`;
  imgMain.style.backgroundImage = `url("./images/${mainFile}")`;
  imgWrap.style.left = isOdd ? "60%" : "0%";
  observer.observe(imgWrap);
  const thumbsArr = sec.dataset.thumbs
    ? sec.dataset.thumbs.split(",").map(s => s.trim())
    : Array.from({ length: 3 }, (_, i) => `section${idx + 1}-${i + 1}.jpg`);

  const container = document.createElement("div");
  container.classList.add("img-container");

  thumbsArr.forEach(file => {
    const thumb = document.createElement("img");
    thumb.src     = `./images/${file}`;
    thumb.alt     = file;
    thumb.loading = "lazy";
    observer.observe(thumb);
    container.appendChild(thumb);
  });
  if (h3) {
    h3.after(container);
    const h3Top    = h3.offsetTop;
    const h3Height = h3.clientHeight;
    const spacing  = 16;
    container.style.position = "absolute";
    container.style.top      = `${h3Top + h3Height + spacing}px`;
    container.style.left     = isOdd ? "10%" : "45%";
    h3.insertAdjacentElement("afterend", imgSingle);
    observer.observe(imgSingle);
  }
});
document.querySelectorAll(".pos-item").forEach(item => {
  const captionEl = item.querySelector(".caption");
  captionEl.textContent = item.dataset.text || "";
});