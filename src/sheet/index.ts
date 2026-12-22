import { Body, Close, Content, Description, Footer, Header, Root, Title, Trigger } from './sheet';

export { sheetRecipe } from './sheet';

// Assembled here on purpose: this file must stay free of the 'use client'
// directive. See AGENTS.md, component authoring conventions.
export const Sheet = { Root, Trigger, Content, Header, Title, Description, Body, Footer, Close };
