import { configureStore } from "@reduxjs/toolkit";

// ===== AUTH REDUCER =====
import {
  isAuthLoginReducer,
  isAuthRegisterReducer,
} from "./features/auth/states/reducer";

// ===== USERS REDUCER =====
import {
  isChangeProfilePasswordReducer,
  isChangeProfileReducer,
  isChangeProfilePhotoActionCreator,
  profileReducer,
  usersReducer,
  userReducer,
  isProfileReducer,
} from "./features/users/states/reducer";

// ===== LINKTREES REDUCER =====
import * as linkTreeReducer from "./features/linktrees/states/reducer";

const store = configureStore({
  reducer: {
    // Auth reducers
    isAuthLogin: isAuthLoginReducer,
    isAuthRegister: isAuthRegisterReducer,

    // Users reducers
    users: usersReducer,
    user: userReducer,
    profile: profileReducer,
    isProfile: isProfileReducer,
    isChangeProfile: isChangeProfileReducer,
    isChangeProfilePhoto: isChangeProfilePhotoActionCreator,
    isChangeProfilePassword: isChangeProfilePasswordReducer,

    // LinkTrees reducers
    linkTrees: linkTreeReducer.linkTreesReducer,
    linkTree: linkTreeReducer.linkTreeReducer,
    isLinkTree: linkTreeReducer.isLinkTreeReducer,
    isLinkTreeAdd: linkTreeReducer.isLinkTreeAddReducer,
    isLinkTreeAdded: linkTreeReducer.isLinkTreeAddedReducer,
    isLinkTreeChange: linkTreeReducer.isLinkTreeChangeReducer,
    isLinkTreeChanged: linkTreeReducer.isLinkTreeChangedReducer,
    isLinkTreeChangeCover: linkTreeReducer.isLinkTreeChangeCoverReducer,
    isLinkTreeChangedCover: linkTreeReducer.isLinkTreeChangedCoverReducer,
    isLinkTreeDelete: linkTreeReducer.isLinkTreeDeleteReducer,
    isLinkTreeDeleted: linkTreeReducer.isLinkTreeDeletedReducer,
  },
});

export default store;
