import type * as types from './types';

export const postListInitialState: types.PostListState = {
    posts: [], 
    loading: false,
    error: null,
};

export function postListReducer(state: types.PostListState, action: types.PostListAction): types.PostListState {
    switch (action.type) {
        case 'GET_POSTS_REQUEST':  {
            return {
                ...state, 
                loading: true, 
                error: null
            };
        }
        case 'GET_POSTS_SUCCESS':  {
            return {
                ...state, 
                loading: false, 
                error: null,
                posts: action.payload
            };
        }
        case 'GET_POSTS_FAILURE':  {
            return {
                ...state, 
                loading: false, 
                error: action.payload,
            };
        }

        default: 
            throw new Error(`Unhandled action type: ${(action as any).type}`);
    }
}

export const postDetailInitialState: types.PostDetailState = {
    post: null, 
    loading: false,
    error: null,
};

export function postDetailReducer(state: types.PostDetailState, action: types.PostDetailAction): types.PostDetailState {
    switch (action.type) {
        case 'GET_POST_REQUEST':  {
            return {
                ...state, 
                loading: true, 
                error: null
            };
        }
        case 'GET_POST_SUCCESS':  {
            return {
                ...state, 
                loading: false, 
                error: null,
                post: action.payload
            };
        }
        case 'GET_POST_FAILURE':  {
            return {
                ...state, 
                loading: false, 
                error: action.payload,
            };
        }

        default: 
            throw new Error(`Unhandled action type: ${(action as any).type}`);
    }
}

export const postFormInitalState: types.PostFormState = {
    form_data: null, 
    created_data: null, 
    loading: false,
    error: null,
};

export function postFormReducer(state: types.PostFormState, action: types.PostFormAction): types.PostFormState {
    switch (action.type) {
        case 'SET_FIELD':  {
            return {
                ...state, 
                loading: false, 
                error: null
            };
        }
        case 'SUBMIT_POST_REQUEST':  {
            return {
                ...state, 
                loading: false, 
                error: null,
            };
        }
        case 'SUBMIT_POST_SUCCESS':  {
            return {
                ...state, 
                loading: false, 
                created_data: action.payload
            };
        }
        case 'SUBMIT_POST_FAILURE':  {
            return {
                ...state, 
                loading: false, 
                error: action.payload,
            };
        }
        default: 
            throw new Error(`Unhandled action type: ${(action as any).type}`);
    }
}

export const commentFormInitalState: types.CommentFormState = {
    form_data: null, 
    created_data: null, 
    loading: false,
    error: null,
};

export function commentFormReducer(state: types.CommentFormState, action: types.PostDetailAction): types.CommentFormState {
    switch (action.type) {
        case 'ADD_COMMENT_REQUEST':  {
            return {
                ...state, 
                loading: false, 
            };
        }
        case 'ADD_COMMENT_SUCCESS':  {
            return {
                ...state, 
                loading: false, 
                created_data: action.payload
            };
        }
        case 'ADD_COMMENT_FAILURE':  {
            return {
                ...state, 
                loading: false, 
                error: action.payload,
            };
        }                
        default: 
            throw new Error(`Unhandled action type: ${(action as any).type}`);
    }
}