/// <reference types="astro/client" />

declare namespace App {
  interface Locals {
    /** Page title — the last-resort alt for a Sanity photo without one (SanityImage) */
    pageTitle?: string;
  }
}
