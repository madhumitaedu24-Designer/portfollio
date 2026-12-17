function createIcon(iconClass) {
  const icon = document.createElement("i");
  icon.className = iconClass;
  icon.setAttribute("aria-hidden", "true");
  return icon;
}

function createItem({ iconClass, label, value, href, external, note }) {
  const item = document.createElement("li");
  item.append(createIcon(iconClass));

  const text = document.createElement("div");
  const labelElement = document.createElement("span");
  labelElement.className = "contact-details__label";
  labelElement.textContent = label;
  text.append(labelElement);

  if (href) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = value;

    if (external) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    if (note) {
      const noteElement = document.createElement("p");
      noteElement.className = "contact-details__note";
      noteElement.id = "linkedin-placeholder-note";
      noteElement.textContent = note;
      link.setAttribute("aria-describedby", noteElement.id);
      text.append(link, noteElement);
    } else {
      text.append(link);
    }
  } else {
    const valueElement = document.createElement("p");
    valueElement.className = "contact-details__value";
    valueElement.textContent = value;
    text.append(valueElement);
  }

  item.append(text);
  return item;
}

export function renderContactLinks(list, profile) {
  if (!list || !profile) {
    return;
  }

  const items = [
    createItem({
      iconClass: "fa-solid fa-phone",
      label: "Phone",
      value: profile.phoneDisplay,
      href: profile.phoneHref
    }),
    createItem({
      iconClass: "fa-solid fa-envelope",
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`
    }),
    createItem({
      iconClass: "fa-solid fa-location-dot",
      label: "Location",
      value: profile.location
    }),
    createItem({
      iconClass: "fa-solid fa-arrow-up-right-from-square",
      label: "LinkedIn",
      value: "linkedin profile",
      href: "http://www.linkedin.com/in/madhumita-mondal-4a0a28423",
      external: true,
      
    })
  ];

  list.replaceChildren(...items);
}
