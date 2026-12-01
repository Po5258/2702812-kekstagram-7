export function checkStringLength(string, maxLength) {
  return string.length <= maxLength;
}

export function isPalindrome(string) {
  const cleanString = string.toLowerCase().replaceAll(' ', '');
  const reversedString = cleanString.split('').reverse().join('');
  return cleanString === reversedString;
}
