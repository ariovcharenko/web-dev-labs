// Arina Ovcharenko - Lab 11

// Feature detection for localStorage (it can be blocked in some browsers)
function storageAvailable(): boolean {
  try {
    return typeof localStorage !== "undefined" && localStorage !== null;
  } catch (error) {
    return false;
  }
}
const hasStorage: boolean = storageAvailable();

function loadSaved(key: string): string | null {
  return hasStorage ? localStorage.getItem(key) : null;
}

function save(key: string, value: string): void {
  if (hasStorage) {
    localStorage.setItem(key, value);
  }
}

// Apply a saved theme preference immediately on load
if (loadSaved("theme") === "dark") {
  document.body.classList.add("dark");
}

// Lab 7 basics
const studentName = "Ada";
let labsCompleted = 6;
let isEnrolled = false;

labsCompleted = labsCompleted + 1;
console.log(`${studentName} has completed ${labsCompleted} labs.`);

// Part 2: typed array of goals, built into the list with a typed parameter
const goals: string[] = [
  "Learn modern front-end development",
  "Build real-world web projects",
  "Get comfortable with Git and GitHub workflows"
];
const goalsList = document.querySelector("#goals-list");

if (goalsList) {
  goals.forEach(function(goal: string) {
    const item = document.createElement("li");
    item.textContent = goal;
    goalsList.appendChild(item);
  });
} else {
  console.warn("goals-list not found on this page");
}

// Like counter elements
const likeBtn = document.querySelector("#like-btn");
const likeCount = document.querySelector("#like-count");
const likeMessage = document.querySelector("#like-message");

// Part 2: LikeCounter with explicit method return types
const LikeCounter = {
  likes: Number(loadSaved("likes")) || 0,
  increment(): void {
    this.likes = this.likes + 1;
    save("likes", this.likes.toString());
    this.render();
  },
  render(): void {
    updateLikeDisplay(this.likes);
  }
};

// Show the saved count immediately on load
LikeCounter.render();

function incrementLikes(): void {
  LikeCounter.increment();
}

function updateLikeDisplay(count: number): void {
  if (!likeCount || !likeMessage) {
    console.warn("like-count or like-message not found on this page");
    return;
  }

  likeCount.textContent = `${count} likes`;

  if (count >= 10) {
    likeMessage.textContent = "Wow, thanks for all the likes!";
  } else if (count >= 5) {
    likeMessage.textContent = "Glad you like it!";
  } else {
    likeMessage.textContent = "";
  }
}

if (likeBtn) {
  likeBtn.addEventListener("click", incrementLikes);
} else {
  console.warn("like-btn not found on this page");
}

// Dark mode toggle with saved preference
const themeBtn = document.querySelector("#theme-btn");

if (themeBtn) {
  themeBtn.addEventListener("click", function(): void {
    document.body.classList.toggle("dark");
    const isDark: boolean = document.body.classList.contains("dark");
    save("theme", isDark ? "dark" : "light");
  });
} else {
  console.warn("theme-btn not found on this page");
}

// Promise and async/await (Lab 9)
function getGreetingAfterDelay(): Promise<string> {
  return new Promise<string>(function(resolve) {
    setTimeout(function() {
      resolve("Hello from the future!");
    }, 800);
  });
}

getGreetingAfterDelay().then(function(message: string) {
  console.log(message);
});

async function showGreeting(): Promise<void> {
  const message: string = await getGreetingAfterDelay();
  console.log(message);
}
showGreeting();

// Part 5: describe the shape of the API response
interface CatFact {
  fact: string;
  length: number;
}

// Fetch a random fact with loading and error states
const factBtn = document.querySelector("#fact-btn");
const factDisplay = document.querySelector("#fact-display");

async function loadFact(): Promise<void> {
  if (!factDisplay) {
    return;
  }

  factDisplay.textContent = "Loading...";

  try {
    const response = await fetch("https://catfact.ninja/fact");

    if (!response.ok) {
      throw new Error("Server responded with an error");
    }

    const data = (await response.json()) as CatFact;
    factDisplay.textContent = data.fact;
  } catch (error) {
    factDisplay.textContent = "Couldn't load a fact right now. Try again.";
    console.error(error);
  }
}

if (factBtn && factDisplay) {
  factBtn.addEventListener("click", loadFact);
} else {
  console.warn("fact-btn or fact-display not found on this page");
}

// Lab 10: Geolocation API with success, denied, and unsupported handling
const locationBtn = document.querySelector("#location-btn");
const locationDisplay = document.querySelector("#location-display");

if (locationBtn && locationDisplay) {
  locationBtn.addEventListener("click", function(): void {
    if (!("geolocation" in navigator)) {
      locationDisplay.textContent = "Geolocation isn't supported.";
      return;
    }

    navigator.geolocation.getCurrentPosition(function(position: GeolocationPosition): void {
      const lat = position.coords.latitude.toFixed(2);
      const lon = position.coords.longitude.toFixed(2);
      locationDisplay.textContent = `You're near ${lat}, ${lon}`;
    }, function(error: GeolocationPositionError): void {
      locationDisplay.textContent = "Location access was denied.";
      console.warn(error);
    });
  });
} else {
  console.warn("location-btn or location-display not found on this page");
}
