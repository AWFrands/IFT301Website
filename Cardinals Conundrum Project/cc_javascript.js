// Alex Frandsen, IFT 301 20252, 04/17/2024

const urlParams = new URLSearchParams(window.location.search);
const optionMap = {
  'answer1': 'Take Marvin Harrison Jr. at 1.04',
  'answer2': 'Trade back to 1.06 & take Malik Nabers',
  'answer3': 'Trade back to 1.11/1.23 & select BPA',
  'answer4': 'Trade back to 1.08 & take Rome Odunze'
};
const favoriteOption = optionMap[urlParams.get('1stOption')];
const secondOption = optionMap[urlParams.get('2ndOption')];
const thirdOption = optionMap[urlParams.get('3rdOption')];
const leastFavoriteOption = optionMap[urlParams.get('4thOption')];

document.getElementById('favorite').innerText = favoriteOption;
document.getElementById('secondChoice').innerText = secondOption;
document.getElementById('thirdChoice').innerText = thirdOption;
document.getElementById('leastFavorite').innerText = leastFavoriteOption;

