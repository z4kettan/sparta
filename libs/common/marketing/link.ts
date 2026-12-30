/**
 * A link on a public page. To jump to a section, give the whole path: `/phones#pricing`.
 * A bare `#pricing` would open the home page, because of the `<base>` tag in index.html.
 */
export interface SiteLink {
  readonly label: string;
  readonly href: string;
}
