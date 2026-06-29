const supervisors = [
  { id: 1, name: "supervisor 1" },
  { id: 2, name: "supervisor 2" },
  { id: 3, name: "supervisor 3" },
  { id: 4, name: "supervisor 4" },
];

const responsibilities = [
  { id: 1, name: "responsibility 1" },
  { id: 2, name: "responsibility 2" },
  { id: 3, name: "responsibility 3" },
  { id: 4, name: "responsibility 4" },
];

const position = [
  { id: 1, name: "position 1" },
  { id: 2, name: "position 2" },
  { id: 3, name: "position 3" },
  { id: 4, name: "position 4" },
];

const division = [
  { id: 1, name: "div 1" },
  { id: 2, name: "div 2" },
  { id: 3, name: "div 3" },
  { id: 4, name: "div 4" },
];

const queues = [
  { id: 1, name: "queue 1" },
  { id: 2, name: "queue 2" },
  { id: 3, name: "queue 3" },
  { id: 4, name: "queue 4" },
];

export function getSupervisors() {
  return supervisors;
}

export function getResponsibilities() {
  return responsibilities;
}

export function getPosition() {
  return position;
}

export function getDivision() {
  return division;
}

export function getQueues() {
  return queues;
}
