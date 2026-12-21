// Runs inside the browser. A phone can never cover either part of the photograph.
function measureHero() {
  const phone = document.querySelector('#collection');
  const screen = phone.querySelector('.screen').getBoundingClientRect();
  const box = phone.getBoundingClientRect();
  const photos = ['.city-photo', '.sky-edge'].map(selector => {
    const node = document.querySelector(selector);
    const photo = node.getBoundingClientRect();
    const gap = Math.max(photo.left - box.right, box.left - photo.right);
    return {
      selector, gap,
      image: getComputedStyle(node).backgroundImage.includes('riyadh-') && photo.width > 0 && photo.height > 0,
      visible: photo.left >= -1 && photo.right <= innerWidth+1,
      independent: !node.contains(phone) && !phone.contains(node),
    };
  });
  const content = [...phone.querySelectorAll('.appbar,.amounts,.rate,.instalment,.property,.panel h2,#advance')];
  const clipped = content.filter(el => {
    const r = el.getBoundingClientRect();
    return r.width && (r.left < screen.left-1 || r.right > screen.right+1 ||
      r.top < screen.top-1 || r.bottom > screen.bottom+1 || el.scrollWidth > el.clientWidth+1);
  }).map(el => el.id || el.className);
  const valid = photos.every(x=>x.image && x.gap>=12 && x.visible && x.independent) &&
    !clipped.length && box.left>=0 && box.right<=innerWidth;
  return {valid, photos, clipped};
}
module.exports = { measureHero };
