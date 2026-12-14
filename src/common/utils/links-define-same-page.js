let linksDefineSamePage = (
  link1,
  link2,
  { compareQuery = false, compareHash = false } = {},
) => {
  if (!link1 || !link2) {
    return true;
  }
  let url1 = null;
  let url2 = null;
  try {
    url1 = new URL(link1);
    url2 = new URL(link2);
  } catch (e) {
    return false;
  }
  let result = url1.origin === url2.origin && url1.pathname === url2.pathname;

  if (compareQuery) {
    result = result && url1.search === url2.search;
  }

  if (compareHash) {
    result = result && url1.hash === url2.hash;
  }

  return result;
};

export default linksDefineSamePage;
