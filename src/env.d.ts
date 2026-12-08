/// <reference types="astro/client" />
/// <reference types="@sanity/astro/module" />

declare namespace App {
  interface Locals {
    /** Лічильник картинок на сторінці — для alt за шаблоном «{Назва сторінки} - N» */
    imageIndex?: number;
    /** Назва сторінки для alt за замовчуванням */
    pageTitle?: string;
  }
}
