import disasterData from "../data/disasterData";
import campData from "../data/campData";
import resourceData from "../data/resourceData";
import volunteerData from "../data/volunteerData";
import allocationData from "../data/allocationData";
import requestData from "../data/requestData";

/* ---------------- STORAGE KEYS ---------------- */

const DISASTER_KEY = "disasters";
const RESOURCE_KEY = "resources";
const REQUEST_KEY = "requests";
const ALLOCATION_KEY = "allocations";
const CAMP_KEY = "camps";
const VOLUNTEER_KEY = "volunteers";

/* ---------------- INIT HELPERS ---------------- */

const initData = (key, defaultData) => {
  const stored = localStorage.getItem(key);

  if (stored) return JSON.parse(stored);

  localStorage.setItem(key, JSON.stringify(defaultData));
  return defaultData;
};

/* ---------------- DISASTERS ---------------- */

export const getDisasters = () => {
  return initData(DISASTER_KEY, disasterData);
};

export const addDisaster = (newDisaster) => {
  const disasters = getDisasters();

  const updated = [
    ...disasters,
    { id: disasters.length + 1, ...newDisaster }
  ];

  localStorage.setItem(DISASTER_KEY, JSON.stringify(updated));
  return updated;
};

export const removeDisaster = (id) => {
  const disasters = getDisasters();
  const updated = disasters.filter((d) => d.id !== id);
  localStorage.setItem(DISASTER_KEY, JSON.stringify(updated));
  return updated;
};

/* ---------------- RESOURCES ---------------- */

export const getResources = () => {
  return initData(RESOURCE_KEY, resourceData);
};

export const addResource = (newResource) => {
  const resources = getResources();

  const updated = [
    ...resources,
    { id: resources.length + 1, allocated: 0, ...newResource }
  ];

  localStorage.setItem(RESOURCE_KEY, JSON.stringify(updated));
  return updated;
};

export const removeResource = (id) => {
  const resources = getResources();
  const updated = resources.filter((r) => r.id !== id);
  localStorage.setItem(RESOURCE_KEY, JSON.stringify(updated));
  return updated;
};

/* ---------------- REQUESTS ---------------- */

export const getRequests = () => {
  return initData(REQUEST_KEY, requestData);
};

/* ---------------- ALLOCATIONS ---------------- */

export const getAllocations = () => {
  return initData(ALLOCATION_KEY, allocationData);
};

/* ---------------- CAMPS ---------------- */

export const getCamps = () => {
  return initData(CAMP_KEY, campData);
};

export const removeCamp = (id) => {
  const camps = getCamps();
  const updated = camps.filter((c) => c.id !== id);
  localStorage.setItem(CAMP_KEY, JSON.stringify(updated));
  return updated;
};

/* ---------------- VOLUNTEERS ---------------- */

export const getVolunteers = () => {
  return initData(VOLUNTEER_KEY, volunteerData);
};

export const removeVolunteer = (id) => {
  const volunteers = getVolunteers();
  const updated = volunteers.filter((v) => v.id !== id);
  localStorage.setItem(VOLUNTEER_KEY, JSON.stringify(updated));
  return updated;
};

/* ---------------- APPROVE LOGIC (MAIN) ---------------- */

export const approveRequest = (req) => {

  let requests = getRequests();
  let allocations = getAllocations();
  let resources = getResources();
  let camps = getCamps();
  let volunteers = getVolunteers();

  /* ---------- RESOURCE REQUEST ---------- */
  if (req.type === "Resource Request") {

    const newAllocation = {
      id: allocations.length + 1,
      resource: "Food & Blankets",
      quantity: req.details,
      allocatedTo: req.name,
      approvedBy: "Admin"
    };

    allocations.push(newAllocation);
    localStorage.setItem(ALLOCATION_KEY, JSON.stringify(allocations));
  }

  /* ---------- CAMP ADDITION ---------- */
  else if (req.type === "Relief Camp Addition") {

    const newCamp = {
      id: camps.length + 1,
      name: req.name,
      location: "Not Specified",
      capacity: 0,
      disasterId: 1,
      status: "Active"
    };

    camps.push(newCamp);
    localStorage.setItem(CAMP_KEY, JSON.stringify(camps));
  }

  /* ---------- VOLUNTEER ADDITION ---------- */
  else if (req.type === "Volunteer Addition") {

    const newVolunteer = {
      id: volunteers.length + 1,
      name: req.name,
      skill: "General",
      status: "Approved"
    };

    volunteers.push(newVolunteer);
    localStorage.setItem(VOLUNTEER_KEY, JSON.stringify(volunteers));
  }

  /* ---------- REMOVE FROM REQUESTS ---------- */

  const updatedRequests = requests.filter((r) => r.id !== req.id);
  localStorage.setItem(REQUEST_KEY, JSON.stringify(updatedRequests));
};