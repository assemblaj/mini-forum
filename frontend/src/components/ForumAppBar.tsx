import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import HomeIcon from '@mui/icons-material/Home';
import { useLocation, useParams,  Link as RouterLink } from 'react-router-dom';
import SendIcon from '@mui/icons-material/Send';
import PostAddIcon from '@mui/icons-material/PostAdd';

export default function ForumAppBar() {
  const loocation = useLocation(); 
  const params = useParams(); 

  
  const isPostList = location.pathname == "/"
  const isPostDetail = location.pathname.startsWith("/post/")
  let postTitle: string  = ''
  if (isPostDetail && params.id !== undefined) {
    postTitle = 'Not Found'
  }

  const isPostNew = location.pathname.startsWith("/new")


  return (
      <AppBar position= "relative">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ 
               mr: 2,
               boxShadow: '1.5px 3px 0px rgba(0, 0, 0, 0.2)',
               outline: 'primary.light',
              '&:hover': {
                backgroundColor: 'primary.dark', 
                color: 'white', 
              },              
            }}
            component={RouterLink} to="/" 
          >
            <HomeIcon/>
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            {isPostList &&
               "Mini Forum"
            }
            {isPostDetail && 
                `${postTitle}`
            }
            {isPostNew &&
               "New Post"
            }
          </Typography>
          {isPostList  &&
            <Button variant="contained" component={RouterLink} to="/new" startIcon={<PostAddIcon />}
              sx = {{
                '&:hover': {
                  backgroundColor: 'primary.dark', 
                  color: 'white', 
              },    
              }}
            >
                    New Post
            </Button>
          }
          {isPostNew &&
             <Button type="submit" variant="contained" form="post-form" startIcon={<SendIcon />}>
                            Submit
             </Button>  
          }
          {isPostDetail &&
             <Button type="submit" variant="contained" form="comment-form" startIcon={<SendIcon />}>
                            Comment
             </Button>  
          }          
          {/*isPostDetail && <Typography>{params.id} </Typography>*/} 
        </Toolbar>
      </AppBar>
  );
}