const getTimeString = (time) => {
  const hours = Math.floor(time / 3600);
  let remainSeconds = Math.floor(time % 3600);
  const min = Math.floor(remainSeconds / 60);

  remainSeconds = remainSeconds % 60;

  return `${hours} hrs ${min} min ${remainSeconds} second ago`;
};

console.log(getTimeString(16278));

let num = "1.2k";

const convertStringToNumbers = (views) => {
  if (!views) return 0;
  const str = views.toLowerCase();
  if (str.includes("k")) {
    return parseFloat(str) * 1000;
  } else if (str.includes("m")) {
    return parseFloat(str) * 1000000;
  } else {
    return parseInt(str);
  }
};
