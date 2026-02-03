function cleanString(value) {
  if (typeof value !== "string") return "";
  return value.trim();
}

function isEmptyString(value) {
  return value.trim().length === 0;
}

module.exports = {
  cleanString,
  isEmptyString
};
