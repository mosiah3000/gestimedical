import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type BlogCategory =
  | 'Todos'
  | 'Maternidad y Bebés'
  | 'Salud Femenina'
  | 'Bienestar y Ciencia'
  | 'Neurología';

export interface ContactSubmission {
  id: string;
  fullName: string;
  entityOrEps: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface UiState {
  isMobileMenuOpen: boolean;
  isMarqueePaused: boolean;
  activeBlogCategory: BlogCategory;
  blogSearchQuery: string;
  selectedPostId: string | null;
  expandedInlinePostIds: string[];
  contactStatus: 'idle' | 'submitting' | 'succeeded';
  lastSubmission: ContactSubmission | null;
}

const initialState: UiState = {
  isMobileMenuOpen: false,
  isMarqueePaused: false,
  activeBlogCategory: 'Todos',
  blogSearchQuery: '',
  selectedPostId: null,
  expandedInlinePostIds: [],
  contactStatus: 'idle',
  lastSubmission: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setMobileMenuOpen(state, action: PayloadAction<boolean>) {
      state.isMobileMenuOpen = action.payload;
    },
    toggleMobileMenu(state) {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    toggleMarqueePaused(state) {
      state.isMarqueePaused = !state.isMarqueePaused;
    },
    setBlogCategory(state, action: PayloadAction<BlogCategory>) {
      state.activeBlogCategory = action.payload;
    },
    setBlogSearchQuery(state, action: PayloadAction<string>) {
      state.blogSearchQuery = action.payload;
    },
    openBlogModal(state, action: PayloadAction<string>) {
      state.selectedPostId = action.payload;
    },
    closeBlogModal(state) {
      state.selectedPostId = null;
    },
    toggleInlinePost(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.expandedInlinePostIds.includes(id)) {
        state.expandedInlinePostIds = state.expandedInlinePostIds.filter((item) => item !== id);
      } else {
        state.expandedInlinePostIds.push(id);
      }
    },
    startContactSubmit(state) {
      state.contactStatus = 'submitting';
    },
    completeContactSubmit(state, action: PayloadAction<ContactSubmission>) {
      state.contactStatus = 'succeeded';
      state.lastSubmission = action.payload;
    },
    resetContactStatus(state) {
      state.contactStatus = 'idle';
    },
  },
});

export const {
  setMobileMenuOpen,
  toggleMobileMenu,
  toggleMarqueePaused,
  setBlogCategory,
  setBlogSearchQuery,
  openBlogModal,
  closeBlogModal,
  toggleInlinePost,
  startContactSubmit,
  completeContactSubmit,
  resetContactStatus,
} = uiSlice.actions;

export default uiSlice.reducer;
