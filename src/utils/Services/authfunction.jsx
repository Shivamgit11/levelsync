import cookie from "react-cookies";

const TOKEN = "_cengage_token_";

export const getExpireDate = (expireTime) => {
  var date = new Date();
  var expiry = new Date(date.getTime() + expireTime);
  return expiry;
};

export const saveToken = (Token, expireTime) => {
  if (Token) {
    // cookie.save(TOKEN, Token, { expires: getExpireDate(expireTime) });
    localStorage.setItem("_cengage_token_", Token);
  }
};

export const getToken = () => {
  // return cookie.load(TOKEN);
  return localStorage.getItem("_cengage_token_")
};

export const removeToken = () => {
  cookie.remove(TOKEN);
};


