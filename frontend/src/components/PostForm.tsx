import {type FC} from 'react'
import Box from '@mui/material/Box';
import FilledInput from '@mui/material/FilledInput';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { Typography } from '@mui/material';
import { useReducer, useState, useEffect } from 'react'
import { postNewPost } from '../api.ts';
import { postFormReducer, postFormInitalState } from '../reducer';
import type { PostFormData } from '../../../shared/forum_types.ts';
import { useNavigate } from 'react-router-dom';

interface PostFormProps {

}

export const PostForm: FC<PostFormProps> = ({  }) => { 
    const [author, setAuthor] = useState('');
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [currentState, dispatch] = useReducer(postFormReducer, postFormInitalState); 
    const navigate = useNavigate();
    
    useEffect(() => {
        if (currentState.created_data) {
            console.log("created data");
            console.log(currentState.created_data);
            navigate(`/post/${currentState.created_data.id}`);
        }
    }, [currentState.created_data, navigate]);

    const handleSubmit = (event: any) => {
      event.preventDefault(); 
      const formData:PostFormData = {
        author, title, content 
      }
      postNewPost(formData, dispatch)
    };  

    return (
        <>
        <Box 
            component="form"
            id="post-form"
            autoComplete="off"
            onSubmit={handleSubmit}
            sx={{
               textAlign: "left", 
               width: 800,
               height: 800, 
               py: 1, 
               px: 4, 
            }}
            style={{ 
                background: "rgb(255, 255, 255)", 
                color: "rgb(0,0,0)",
            }}            
        >
                <Box sx = {{ py: .5 }}>

                    <FormControl>
                        <InputLabel htmlFor="author-component">Author</InputLabel>
                        <OutlinedInput
                        id="author-component"
                        label="Author"
                        value = {author}
                        required 
                        onChange={(e) => setAuthor(e.target.value)}
                        />
                    </FormControl>
                </Box> 
                
                <Box sx = {{ py: .5}}>
                    <FormControl fullWidth>
                        <InputLabel htmlFor="title-component">Title</InputLabel>
                        <OutlinedInput
                        id="title-component"
                        label="Title"
                        required
                        fullWidth 
                        value = {title}
                        onChange={(e) => setTitle(e.target.value)}

                        />
                    </FormControl>       
                </Box> 

                <Box sx = {{ py: .5 }}>
                    <FormControl fullWidth>
                            <TextField
                            id="content-component"
                            defaultValue=""
                            label="Post"
                            fullWidth
                            required 
                            multiline
                            rows={15}
                            value = {content}
                            onChange={(e) => setContent(e.target.value)}
                            />
                    </FormControl>       
                </Box>
                
                <Box sx = {{ py: .5, display: 'flex', justifyContent: 'flex-end'  }}>
                    <Button type="submit" variant="contained">
                            Submit
                    </Button>
                </Box> 
        </Box>
        </>
    );
};