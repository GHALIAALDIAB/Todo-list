import * as React from 'react';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { Alert, Stack } from '@mui/material';

export default function SimpleSnackbar({ open, message }) {

  const action = (
    <React.Fragment>
      <IconButton
        size="small"
        aria-label="close"
        color="inherit"

      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </React.Fragment>
  );

  return (
    <div>
      <Stack splacing={2} sx={{ width: "100vh" }}>
        <Snackbar
          open={open}
          message={message}
          action={action}
        />
        {/* 
        <Alert
          open={open}
          severity='success'
          sx={{ width: "30vh", backgroundColor: "#00cfff" }}>
          {message}
        </Alert> */}
      </Stack>
    </div>
  );
}
