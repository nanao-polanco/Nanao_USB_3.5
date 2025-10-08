export const User = {
  me: async ()=> null,
  login: ()=> alert('Login stub - implement your auth'),
  logout: async ()=> { localStorage.removeItem('nanao_current_user'); location.reload(); },
  list: async ()=> [],
  filter: async ()=> [],
  update: async ()=> null
};
export default User;
