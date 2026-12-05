import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdArrowBack, MdCameraAlt } from 'react-icons/md';
import { API_BASE_URL } from '../../services/api';

const Profile = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState(null);
  const [profile, setProfile] = useState({
    username: '',
    email: '',
    created_at: '',
    avatar: '',
  });
  const [originalProfile, setOriginalProfile] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const storedUserId = localStorage.getItem('user_id');
    if (storedUserId) {
      setUserId(storedUserId);
      fetchProfile(storedUserId);
    } else {
      setMessage({ type: 'error', text: 'No user ID found. Please log in.' });
      setLoading(false);
    }
  }, []);

  const fetchProfile = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/profile?id=${id}`, {
        method: 'GET',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) throw new Error('Server error');

      const data = await response.json();

      if (data.success && data.user) {
        const userData = {
          username: data.user.username || '',
          email: data.user.email || '',
          created_at: data.user.created_at || '',
          avatar: data.user.avatar || '',
        };
        setProfile(userData);
        setOriginalProfile(userData);
        if (userData.avatar) {
          setAvatarPreview(`${API_BASE_URL}/uploads/profiles/${userData.avatar}`);
        }
      } else {
        setMessage({ type: 'error', text: data.message || 'Failed to load profile.' });
      }
    } catch (error) {
      console.error('Fetch Error:', error);
      setMessage({ type: 'error', text: 'Connection failed' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditToggle = () => {
    if (isEditing) {
      setProfile(originalProfile);
      setAvatarFile(null);
      setAvatarPreview(
        originalProfile?.avatar
          ? `${API_BASE_URL}/uploads/profiles/${originalProfile.avatar}`
          : null
      );
      setMessage({ type: '', text: '' });
    }
    setIsEditing(!isEditing);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    const formData = new FormData();
    formData.append('username', profile.username);
    if (avatarFile) {
      formData.append('avatar', avatarFile);
    }

    try {
      const response = await fetch(`${API_BASE_URL}/auth/profile`, {
        method: 'POST',
        credentials: 'include',
        body: formData,
      });

      if (!response.ok) throw new Error('Update failed');

      const data = await response.json();

      if (data.success) {
        setMessage({ type: 'success', text: 'Profile updated successfully.' });
        const updatedProfile = { ...profile, avatar: data.avatar || profile.avatar };
        setOriginalProfile(updatedProfile);
        setProfile(updatedProfile);
        setIsEditing(false);

        const storedUserItem = localStorage.getItem('user');
        if (storedUserItem) {
          const storedUser = JSON.parse(storedUserItem);
          const newStoredUser = {
            ...storedUser,
            username: updatedProfile.username,
            avatar: updatedProfile.avatar,
          };
          localStorage.setItem('user', JSON.stringify(newStoredUser));
        }
      } else {
        setMessage({ type: 'error', text: data.message || 'Update failed.' });
      }
    } catch (error) {
      console.error('Update error:', error);
      setMessage({ type: 'error', text: 'Network error occurred.' });
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '---';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="auth-shell">
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Loading profile...
        </p>
      </div>
    );
  }

  return (
    <div className="auth-shell">
      <button
        type="button"
        className="auth-back-link"
        onClick={() => navigate(-1)}
        style={{ cursor: 'pointer' }}
      >
        <MdArrowBack size={16} /> Back
      </button>

      <div className="auth-card" style={{ maxWidth: 460 }}>
        <div className="auth-brand" style={{ marginBottom: 22 }}>
          <div
            style={{
              position: 'relative',
              width: 96,
              height: 96,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #f97316, #ea580c)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.25rem',
              fontWeight: 700,
              color: '#fff',
              overflow: 'hidden',
              marginBottom: 14,
              border: '3px solid var(--border-strong)',
            }}
          >
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt="User Avatar"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : profile.username ? (
              profile.username.charAt(0).toUpperCase()
            ) : (
              'U'
            )}
            {isEditing && (
              <div
                onClick={() => document.getElementById('avatarUpload').click()}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(0,0,0,0.55)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <MdCameraAlt size={26} color="#fff" />
              </div>
            )}
          </div>
          <input
            type="file"
            id="avatarUpload"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleAvatarChange}
          />
          <h1 className="auth-title">{profile.username || 'Manager Profile'}</h1>
          <p className="auth-subtitle">{profile.email || 'Account settings'}</p>
        </div>

        {message.text && (
          <div
            className={`auth-alert ${
              message.type === 'success' ? 'auth-alert-success' : 'auth-alert-error'
            }`}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleUpdate}>
          <div className="auth-field">
            <label className="auth-label">Username</label>
            {isEditing ? (
              <input
                type="text"
                name="username"
                className="auth-input"
                value={profile.username}
                onChange={handleChange}
                required
              />
            ) : (
              <div
                className="auth-input"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'var(--bg-subtle)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                {profile.username || 'Not set'}
              </div>
            )}
          </div>

          <div className="auth-field">
            <label className="auth-label">Email address</label>
            <div
              className="auth-input"
              style={{
                display: 'flex',
                alignItems: 'center',
                background: 'var(--bg-subtle)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              {profile.email || 'Not set'}
            </div>
          </div>

          <div className="auth-field">
            <label className="auth-label">Member since</label>
            <div
              className="auth-input"
              style={{
                display: 'flex',
                alignItems: 'center',
                background: 'var(--bg-subtle)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              {formatDate(profile.created_at)}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            {isEditing ? (
              <>
                <button
                  type="button"
                  onClick={handleEditToggle}
                  className="saas-btn-ghost"
                  style={{ flex: 1, height: 42 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="auth-btn-primary"
                  style={{ flex: 2, marginTop: 0 }}
                >
                  Save changes
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleEditToggle}
                className="auth-btn-primary"
                style={{ marginTop: 0 }}
              >
                Edit profile
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
