const people = [];
let nextId = 1;

export function initDB() {
  return Promise.resolve();
}

export function getPersons() {
  return Promise.resolve([...people].sort((a, b) => b.id - a.id));
}

export function addPerson(person) {
  const id = nextId++;
  const newPerson = { ...person, id };
  people.unshift(newPerson);
  return Promise.resolve(id);
}

export function updatePerson(person) {
  const index = people.findIndex(item => item.id === person.id);
  if (index !== -1) {
    people[index] = { ...person };
    return Promise.resolve(1);
  }
  return Promise.resolve(0);
}

export function deletePerson(id) {
  const index = people.findIndex(item => item.id === id);
  if (index !== -1) {
    people.splice(index, 1);
    return Promise.resolve(1);
  }
  return Promise.resolve(0);
}
