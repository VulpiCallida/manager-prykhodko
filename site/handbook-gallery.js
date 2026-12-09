const gallery = document.querySelector('#handbook-gallery');
const screens = [
  ['overview.png', 'Главная страница и оглавление'],
  ['calculator.png', 'Интерактивный калькулятор'],
  ['matrix.png', 'Матрица выбора метода исследования по типу продукта'],
];
for (const [filename, caption] of screens) {
  const position = document.createComment(filename);
  gallery.querySelector('.project-screenshots').append(position);
  const image = new Image();
  image.alt = caption;
  image.onload = () => {
    const link = document.createElement('a');
    link.href = image.src;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(image);
    const label = document.createElement('figcaption');
    label.textContent = caption;
    const figure = document.createElement('figure');
    figure.append(link, label);
    position.replaceWith(figure);
    gallery.hidden = false;
  };
  image.src = 'assets/images/projects/product-management-handbook/' + filename;
}