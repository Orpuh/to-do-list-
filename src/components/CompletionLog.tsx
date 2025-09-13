import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  Button,
  Paper,
  AppBar,
  Toolbar,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  CheckCircle as CheckCircleIcon,
  DeleteSweep as DeleteSweepIcon,
} from '@mui/icons-material';
import { useTaskContext } from '../context/TaskContext';
import dayjs from 'dayjs';

const CompletionLog = () => {
  const navigate = useNavigate();
  const { completedTasks, clearCompletedTasks } = useTaskContext();

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => navigate('/')}
            sx={{ mr: 2 }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Completed Tasks
          </Typography>
          {completedTasks.length > 0 && (
            <IconButton
              color="inherit"
              onClick={clearCompletedTasks}
              title="Clear all completed tasks"
            >
              <DeleteSweepIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4 }}>
        {completedTasks.length === 0 ? (
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Typography color="text.secondary">
              No completed tasks yet
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate('/')}
              sx={{ mt: 2 }}
            >
              Go Back to Tasks
            </Button>
          </Paper>
        ) : (
          <List>
            {completedTasks.map((task) => (
              <Paper key={task.id} elevation={1} sx={{ mb: 2 }}>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary={task.title}
                    secondary={
                      <>
                        {task.description && (
                          <Typography variant="body2" color="text.secondary">
                            {task.description}
                          </Typography>
                        )}
                        <Typography variant="caption" color="text.secondary">
                          Due: {dayjs(task.deadline).format('DD/MM/YYYY HH:mm')}
                        </Typography>
                      </>
                    }
                  />
                </ListItem>
              </Paper>
            ))}
          </List>
        )}
      </Container>
    </Box>
  );
};

export default CompletionLog; 