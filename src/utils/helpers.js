import toast from "react-hot-toast";

export const FALLBACK_AVATAR = "/assets/images/Home.jpg";
export const FALLBACK_CAMPUS = "/assets/images/college.png";

export const handleImageError = (fallback = FALLBACK_AVATAR) => (e) => {
  if (e.currentTarget.dataset.fallbackApplied) return;
  e.currentTarget.dataset.fallbackApplied = "true";
  e.currentTarget.src = fallback;
};

export const copyToClipboard = async (text, label = "Copied to clipboard!") => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(label);
    return true;
  } catch {
    toast.error("Could not copy automatically");
    return false;
  }
};

const MONTH_INDEX = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
};

/**
 * Computes days until a friend's next birthday from strings like "17 June" or "9 November".
 */
export const getDaysUntilBirthday = (birthdayStr) => {
  if (!birthdayStr) return 999;
  const parts = birthdayStr.trim().split(/\s+/);
  if (parts.length < 2) return 999;
  const day = parseInt(parts[0], 10);
  const month = MONTH_INDEX[parts[1].toLowerCase()];
  if (Number.isNaN(day) || month === undefined) return 999;

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let nextBday = new Date(now.getFullYear(), month, day);
  if (nextBday < today) {
    nextBday = new Date(now.getFullYear() + 1, month, day);
  }
  const diffMs = nextBday.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
};

export const getUpcomingBirthdays = (friendsList, limit = 3) => {
  return [...friendsList]
    .map((f) => ({
      ...f,
      daysUntil: getDaysUntilBirthday(f.birthday),
    }))
    .sort((a, b) => a.daysUntil - b.daysUntil)
    .slice(0, limit);
};

export const getStoredLikes = () => {
  try {
    return JSON.parse(localStorage.getItem("imcc_friend_likes") || "{}");
  } catch {
    return {};
  }
};

export const toggleStoredLike = (slug) => {
  const likes = getStoredLikes();
  const next = !likes[slug];
  likes[slug] = next;
  try {
    localStorage.setItem("imcc_friend_likes", JSON.stringify(likes));
  } catch {
    // ignore storage quota errors
  }
  return next;
};

export const getStoredMessages = (slug) => {
  try {
    const all = JSON.parse(localStorage.getItem("imcc_friend_messages") || "{}");
    return Array.isArray(all[slug]) ? all[slug] : [];
  } catch {
    return [];
  }
};

export const addStoredMessage = (slug, entry) => {
  try {
    const all = JSON.parse(localStorage.getItem("imcc_friend_messages") || "{}");
    const current = Array.isArray(all[slug]) ? all[slug] : [];
    const updated = [entry, ...current];
    all[slug] = updated;
    localStorage.setItem("imcc_friend_messages", JSON.stringify(all));
    return updated;
  } catch {
    return [entry];
  }
};

export const getGalleryFavorites = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem("imcc_gallery_favs") || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const toggleGalleryFavorite = (id) => {
  const current = getGalleryFavorites();
  const exists = current.includes(id);
  const updated = exists ? current.filter((x) => x !== id) : [...current, id];
  try {
    localStorage.setItem("imcc_gallery_favs", JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
  return updated;
};

export const getBirthdayWishes = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem("imcc_birthday_wishes") || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const addBirthdayWish = (wish) => {
  const current = getBirthdayWishes();
  const updated = [wish, ...current];
  try {
    localStorage.setItem("imcc_birthday_wishes", JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
  return updated;
};
