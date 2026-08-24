'use client';

import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import AranaLogo from '@/views/auth/components/AranaLogo';

export default function LoginForm() {
  const router = useRouter();
  const pathname = usePathname();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [adminType, setAdminType] = useState('Root admin');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // TODO: Replace this temporary direct navigation with real authentication
    // when the backend API is ready (e.g. validate credentials, acquire tokens/cookies).
    console.log('Login triggered with:', { email, password, adminType });

    const match = pathname.match(/^\/(ar|en|jpn|fr)(\/|$)/i);
    const targetDashboardUrl = match ? `/${match[1].toLowerCase()}/dashboard` : '/dashboard';
    router.push(targetDashboardUrl);
  };

  return (
    <Box
      component="form"
      onSubmit={handleLogin}
      sx={{
        width: '100%',
        maxWidth: 440,
        backgroundColor: '#EDF1F5',
        borderRadius: '20px',
        boxShadow: '0 16px 48px rgba(0, 0, 0, 0.28)',
        px: { xs: 3, sm: 4 },
        pt: 3.5,
        pb: 3,
        boxSizing: 'border-box',
        position: 'relative',
        zIndex: 1,
      }}
    >
      {/* Top Header Label */}
      <Typography
        variant="caption"
        sx={{
          color: '#7E8B9B',
          fontSize: '0.85rem',
          fontWeight: 500,
          display: 'block',
          mb: 2.5,
        }}
      >
        Portal Login
      </Typography>

      {/* Arana Security Brand Logo */}
      <Box sx={{ mb: 2.5 }}>
        <AranaLogo width={180} height={50} />
      </Box>

      {/* Greeting Title */}
      <Box sx={{ mb: 2.5 }}>
        <Typography
          variant="body2"
          sx={{
            color: '#64748B',
            fontSize: '0.92rem',
            lineHeight: 1.3,
          }}
        >
          Proceed with your
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            color: '#1E2E48',
            fontSize: '1.05rem',
            fontWeight: 700,
          }}
        >
          Portal Login
        </Typography>
      </Box>

      {/* Form Fields */}
      <Stack spacing={2}>
        {/* Email Address */}
        <Box>
          <Typography
            component="label"
            sx={{
              display: 'block',
              color: '#334155',
              fontSize: '0.85rem',
              fontWeight: 500,
              mb: 0.6,
            }}
          >
            Email address
          </Typography>
          <OutlinedInput
            fullWidth
            size="small"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{
              backgroundColor: '#FFFFFF',
              borderRadius: '6px',
              fontSize: '0.875rem',
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#E2E8F0',
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: '#CBD5E1',
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: '#1E3E64',
              },
              '& input::placeholder': {
                color: '#94A3B8',
                opacity: 1,
              },
            }}
          />
        </Box>

        {/* Password */}
        <Box>
          <Typography
            component="label"
            sx={{
              display: 'block',
              color: '#334155',
              fontSize: '0.85rem',
              fontWeight: 500,
              mb: 0.6,
            }}
          >
            Password
          </Typography>
          <OutlinedInput
            fullWidth
            size="small"
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={() => setShowPassword((prev) => !prev)}
                  edge="end"
                  size="small"
                  sx={{ color: '#64748B' }}
                >
                  {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                </IconButton>
              </InputAdornment>
            }
            sx={{
              backgroundColor: '#FFFFFF',
              borderRadius: '6px',
              fontSize: '0.875rem',
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#E2E8F0',
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: '#CBD5E1',
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: '#1E3E64',
              },
              '& input::placeholder': {
                color: '#94A3B8',
                opacity: 1,
              },
            }}
          />
        </Box>

        {/* Select Admin Type */}
        <Box>
          <Typography
            component="label"
            sx={{
              display: 'block',
              color: '#334155',
              fontSize: '0.85rem',
              fontWeight: 500,
              mb: 0.6,
            }}
          >
            Select Admin Type
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={adminType}
              onChange={(e) => setAdminType(e.target.value)}
              sx={{
                backgroundColor: '#FFFFFF',
                borderRadius: '6px',
                fontSize: '0.875rem',
                color: '#334155',
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#E2E8F0',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#CBD5E1',
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#1E3E64',
                },
              }}
            >
              <MenuItem value="Root admin">Root admin</MenuItem>
              <MenuItem value="Sub admin">Sub admin</MenuItem>
              <MenuItem value="Portal admin">Portal admin</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Stack>

      {/* Login Button */}
      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={{
          mt: 3,
          mb: 2.5,
          py: 1.15,
          backgroundColor: '#203859',
          color: '#FFFFFF',
          borderRadius: '6px',
          fontWeight: 600,
          fontSize: '0.925rem',
          textTransform: 'none',
          boxShadow: 'none',
          '&:hover': {
            backgroundColor: '#162840',
            boxShadow: 'none',
          },
        }}
      >
        Login
      </Button>

      {/* Footer Copyright */}
      <Typography
        variant="caption"
        sx={{
          display: 'block',
          textAlign: 'center',
          color: '#64748B',
          fontSize: '0.75rem',
        }}
      >
        Copyright © Arana Security 2026
      </Typography>
    </Box>
  );
}
