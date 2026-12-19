let profiles = [];
let nextId = 1;

function getAll() {
  return profiles;
}

function getById(id) {
  return profiles.find((profile) => profile.id === Number(id));
}

function create(data) {
  const profile = {
    id: nextId++,
    name: data.name,
    email: data.email,
    professionalTitle: data.professionalTitle,
    biography: data.biography,
    skills: data.skills || [],
  };

  profiles.push(profile);
  return profile;
}

function update(id, data) {
  const index = profiles.findIndex(
    (profile) => profile.id === Number(id)
  );

  if (index === -1) {
    return null;
  }

  profiles[index] = {
    id: Number(id),
    name: data.name,
    email: data.email,
    professionalTitle: data.professionalTitle,
    biography: data.biography,
    skills: data.skills || [],
  };

  return profiles[index];
}

function remove(id) {
  const index = profiles.findIndex(
    (profile) => profile.id === Number(id)
  );

  if (index === -1) {
    return false;
  }

  profiles.splice(index, 1);
  return true;
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};