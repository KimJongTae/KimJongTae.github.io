// 공개하면 안 되는 정보의 형태. 실제 값은 저장소에 남기지 않는다.
export const PRIVATE_PATTERNS = [
  ["휴대전화 번호", /(?:\+82[-\s]?|0)1[016789][-\s.]?\d{3,4}[-\s.]?\d{4}(?!\d)/],
  ["주민등록번호", /(?<!\d)\d{6}-[1-4]\d{6}(?!\d)/],
  ["생년월일", /생년월일|만\s?\d{2}세/],
  ["연봉", /연봉|\d,\d{3}만\s?원/],
  ["상세 주소", /[가-힣]+(?:로|길)\s?\d+번?[가-힣]*길?\s\d+/],
  ["병역", /병역|만기제대/],
];

export const findPrivateInfo = (text) =>
  PRIVATE_PATTERNS.filter(([, pattern]) => pattern.test(text)).map(
    ([name]) => name
  );
