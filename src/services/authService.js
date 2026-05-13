export const loginUser = async (username, password) => {

    const users = [
    {
      id: 1,
      username: "admin@school.com",
      password: "admin123",
      role: "admin",
      name: "Admin User"
    },
    {
      id: 2,
      username: "staff@school.com",
      password: "staff123",
      role: "staff",
      name: "Staff User"
    }
  ];

  await new Promise((resolve) => setTimeout(resolve, 500));

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    throw new Error("Invalid credentials");
  }

  return {
    token: "STATIC_FAKE_JWT_TOKEN",
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name
    }
  };
};
