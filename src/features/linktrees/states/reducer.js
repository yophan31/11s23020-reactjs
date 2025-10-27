import { ActionType } from "./action";

export function linkTreesReducer(states = [], action) {
  switch (action.type) {
    case ActionType.SET_LINK_TREES:
      return action.payload;
    default:
      return states;
  }
}

export function linkTreeReducer(state = null, action) {
  switch (action.type) {
    case ActionType.SET_LINK_TREE:
      return action.payload;
    default:
      return state;
  }
}

export function isLinkTreeReducer(state = false, action) {
  switch (action.type) {
    case ActionType.SET_IS_LINK_TREE:
      return action.payload;
    default:
      return state;
  }
}

export function isLinkTreeAddReducer(state = false, action) {
  switch (action.type) {
    case ActionType.SET_IS_LINK_TREE_ADD:
      return action.payload;
    default:
      return state;
  }
}

export function isLinkTreeAddedReducer(state = false, action) {
  switch (action.type) {
    case ActionType.SET_IS_LINK_TREE_ADDED:
      return action.payload;
    default:
      return state;
  }
}

export function isLinkTreeChangeReducer(state = false, action) {
  switch (action.type) {
    case ActionType.SET_IS_LINK_TREE_CHANGE:
      return action.payload;
    default:
      return state;
  }
}

export function isLinkTreeChangedReducer(state = false, action) {
  switch (action.type) {
    case ActionType.SET_IS_LINK_TREE_CHANGED:
      return action.payload;
    default:
      return state;
  }
}

export function isLinkTreeChangeCoverReducer(state = false, action) {
  switch (action.type) {
    case ActionType.SET_IS_LINK_TREE_CHANGE_COVER:
      return action.payload;
    default:
      return state;
  }
}

export function isLinkTreeChangedCoverReducer(state = false, action) {
  switch (action.type) {
    case ActionType.SET_IS_LINK_TREE_CHANGED_COVER:
      return action.payload;
    default:
      return state;
  }
}

export function isLinkTreeDeleteReducer(state = false, action) {
  switch (action.type) {
    case ActionType.SET_IS_LINK_TREE_DELETE:
      return action.payload;
    default:
      return state;
  }
}

export function isLinkTreeDeletedReducer(state = false, action) {
  switch (action.type) {
    case ActionType.SET_IS_LINK_TREE_DELETED:
      return action.payload;
    default:
      return state;
  }
}
