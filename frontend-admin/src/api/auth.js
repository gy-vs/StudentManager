import request from './request';

export const authApi = {
  login(data) {
    return request.post('/auth/login', data);
  },
  
  getCurrentUser() {
    return request.get('/auth/me');
  }
};
