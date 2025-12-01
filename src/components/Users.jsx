import { useState } from 'react';

const mockData = [
  { username: 'Ola Normann', email: 'ola.normann@norge.no' },
  { username: 'Torleif', email: 'torleif@kodehode.no' },
  { username: 'Jan Egil', email: 'jan.egil@kodehode.no' },
  { username: 'Sander', email: 'sander@kodehode.no' }
];

export function Users() {
  const [users, setUsers] = useState(mockData);
  const [newUser, setNewUser] = useState({ username: '', email: '' });

  const handleInputChange = e => {
    const { name, value } = e.target;

    setNewUser(prev => ({ ...prev, [name]: value }));
  };

  const handleAddUser = () => {
    if (newUser.username && newUser.email) {
      setUsers(prev => [...prev, newUser]);
      setNewUser({ username: '', email: '' });
    }
  };

  return (
    <div className='users-component'>
      <h2>Users</h2>

      <div className='add-user-form'>
        <input
          type='text'
          name='username'
          placeholder='Username'
          value={newUser.username}
          onChange={handleInputChange}
        />
        <input
          type='email'
          name='email'
          placeholder='Email'
          value={newUser.email}
          onChange={handleInputChange}
        />
        <button onClick={handleAddUser}>Add User</button>
      </div>

      <ul className='user-list'>
        {users.map((user, index) => (
          <li key={index}>
            <strong>{user.username}</strong> ({user.email})
          </li>
        ))}
      </ul>
    </div>
  );
}
