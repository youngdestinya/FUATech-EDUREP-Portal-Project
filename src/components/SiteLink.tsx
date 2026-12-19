import React from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { resolveSiteDestination, type AppMode } from '../config/siteConfig';

export interface SiteLinkProps extends Omit<LinkProps, 'to'> {
  to: string;
  targetSite?: AppMode;
}

/**
 * Domain-aware link component that routes smoothly via React Router within the
 * active app (Main Website or Integrated Portal) and renders a direct cross-origin
 * anchor whenever the destination belongs to the sibling domain.
 */
export const SiteLink: React.FC<SiteLinkProps> = ({
  to,
  targetSite,
  children,
  replace: _replace,
  state: _state,
  relative: _relative,
  preventScrollReset: _preventScrollReset,
  viewTransition: _viewTransition,
  ...rest
}) => {
  const { isExternal, href } = resolveSiteDestination(to, targetSite);

  if (isExternal) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link
      to={href}
      replace={_replace}
      state={_state}
      relative={_relative}
      preventScrollReset={_preventScrollReset}
      viewTransition={_viewTransition}
      {...rest}
    >
      {children}
    </Link>
  );
};
