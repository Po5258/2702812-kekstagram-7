const AVATAR_SIZE = 35;
const COMMENTS_PER_PAGE = 5;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const shownCommentsCount = bigPicture.querySelector('.social__comment-shown-count');
const totalCommentsCount = bigPicture.querySelector('.social__comment-total-count');
const socialCaption = bigPicture.querySelector('.social__caption');
const commentsList = bigPicture.querySelector('.social__comments');
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

let currentComments = [];
let renderedCommentsCount = 0;

const createCommentElement = ({ avatar, name, message }) => {
  const commentItem = document.createElement('li');
  commentItem.classList.add('social__comment');

  const avatarImg = document.createElement('img');
  avatarImg.classList.add('social__picture');
  avatarImg.src = avatar;
  avatarImg.alt = name;
  avatarImg.width = AVATAR_SIZE;
  avatarImg.height = AVATAR_SIZE;

  const textP = document.createElement('p');
  textP.classList.add('social__text');
  textP.textContent = message;

  commentItem.append(avatarImg, textP);
  return commentItem;
};

const updateCommentsCounter = () => {
  const total = currentComments.length;

  if (shownCommentsCount && totalCommentsCount) {
    shownCommentsCount.textContent = renderedCommentsCount;
    totalCommentsCount.textContent = total;
  } else if (commentsCount) {
    commentsCount.textContent = total;
  }

  if (renderedCommentsCount >= total) {
    commentsLoader.classList.add('hidden');
  } else {
    commentsLoader.classList.remove('hidden');
  }
};

const renderNextComments = () => {
  const nextComments = currentComments.slice(
    renderedCommentsCount,
    renderedCommentsCount + COMMENTS_PER_PAGE
  );
  const fragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    fragment.append(createCommentElement(comment));
  });

  commentsList.append(fragment);
  renderedCommentsCount += nextComments.length;
  updateCommentsCounter();
};

const onCommentsLoaderClick = (evt) => {
  evt.preventDefault();
  renderNextComments();
};

const onDocumentKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeBigPicture();
  }
};

function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  commentsLoader.removeEventListener('click', onCommentsLoaderClick);
  currentComments = [];
  renderedCommentsCount = 0;
}

const openBigPicture = ({ url, likes, comments, description }) => {
  bigPictureImg.src = url;
  bigPictureImg.alt = description;
  likesCount.textContent = likes;
  if (commentsCount) {
    commentsCount.textContent = comments.length;
  }
  socialCaption.textContent = description;

  commentsList.innerHTML = '';
  currentComments = comments;
  renderedCommentsCount = 0;

  commentCountBlock.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');

  renderNextComments();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  commentsLoader.addEventListener('click', onCommentsLoaderClick);
};

closeButton.addEventListener('click', closeBigPicture);

export { openBigPicture };
