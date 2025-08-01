import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { searchUser, getUserRepositories, getReadme } from "../utils/api";

const initialState = {
  user: null,
  repositories: [],
  selectedRepo: null,
  readme: "",
  loading: false,
  error: "",
  searchQuery: "",
};

export const fetchUserData = createAsyncThunk(
  "app/fetchUserData",
  async (username, { rejectWithValue }) => {
    try {
      const user = await searchUser(username);
      const repositories = await getUserRepositories(username);
      return { user, repositories };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchReadme = createAsyncThunk(
  "app/fetchReadme",
  async ({ username, repoName, branch }, { rejectWithValue }) => {
    try {
      const readme = await getReadme(username, repoName, branch);
      return readme;
    } catch (error) {
      return rejectWithValue("Failed to load README");
    }
  }
);

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setSelectedRepo: (state, action) => {
      state.selectedRepo = action.payload;
      state.readme = "";
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    clearError: (state) => {
      state.error = "";
    },
    resetState: (state) => {
      state.user = null;
      state.repositories = [];
      state.selectedRepo = null;
      state.readme = "";
      state.error = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserData.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(fetchUserData.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.repositories = action.payload.repositories;
        state.error = "";
      })
      .addCase(fetchUserData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchReadme.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchReadme.fulfilled, (state, action) => {
        state.loading = false;
        state.readme = action.payload;
      })
      .addCase(fetchReadme.rejected, (state, action) => {
        state.loading = false;
        state.readme = action.payload;
      });
  },
});

export const { setSelectedRepo, setSearchQuery, clearError, resetState } =
  appSlice.actions;

export default appSlice.reducer;
