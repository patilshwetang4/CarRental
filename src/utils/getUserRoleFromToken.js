// // src/utils/getUserRoleFromToken.js

// export const getUserRoleFromToken = () => {
//   const token = localStorage.getItem("token");
//   if (!token) return null;

//   try {
//     const base64Payload = token.split('.')[1];
//     const decodedPayload = JSON.parse(atob(base64Payload));
//     const role = decodedPayload.role || decodedPayload.Role || decodedPayload.roles;

//     if (typeof role === 'string') {
//       return role.toLowerCase().includes('admin') ? 'admin' : 'user';
//     }

//     if (Array.isArray(role)) {
//       return role.some(r => r.toLowerCase().includes('admin')) ? 'admin' : 'user';
//     }

//     return 'user';
//   } catch (e) {
//     console.error("Error decoding token:", e);
//     return null;
//   }
// };
