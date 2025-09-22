export const getUserRoleFromToken = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const base64Payload = token.split('.')[1];
    const decodedPayload = JSON.parse(atob(base64Payload));

    // Normalize different role formats
    const role = decodedPayload.role || decodedPayload.Role || decodedPayload.roles;

    if (typeof role === 'string') {
      return role.toLowerCase().includes('admin') ? 'admin' : 'user';
    }

    if (Array.isArray(role)) {
      return role.some(r => r.toLowerCase().includes('admin')) ? 'admin' : 'user';
    }

    return 'user'; // default fallback
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};
