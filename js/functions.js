export function checkStringLength(string, maxLength) {
  return string.length <= maxLength;
}

export function isPalindrome(string) {
  const cleanString = string.toLowerCase().replaceAll(' ', '');
  const reversedString = cleanString.split('').reverse().join('');
  return cleanString === reversedString;
}

const parseTimeToMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

export const isMeetingWithinWorkday = (workStart, workEnd, meetingStart, meetingDuration) => {
  const workStartMinutes = parseTimeToMinutes(workStart);
  const workEndMinutes = parseTimeToMinutes(workEnd);
  const meetingStartMinutes = parseTimeToMinutes(meetingStart);
  const meetingEndMinutes = meetingStartMinutes + meetingDuration;

  return meetingStartMinutes >= workStartMinutes && meetingEndMinutes <= workEndMinutes;
};
