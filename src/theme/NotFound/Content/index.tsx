import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import type {Props} from '@theme/NotFound/Content';
import Icon from '@site/src/components/Icon';

export default function NotFoundContent({className}: Props): ReactNode {
  return (
    <main className={clsx('container', className)}>
      <div className="zidigo-404">
        <p className="zidigo-404__code">404</p>
        <h1 className="zidigo-404__title">Página no encontrada</h1>
        <p className="zidigo-404__text">
          La página que busca no existe o fue movida. Vuelva al inicio o abra
          la guía rápida de integración.
        </p>
        <div className="zidigo-404__actions">
          <a href="/" className="zidigo-404__btn zidigo-404__btn--primary">
            <Icon name="house" />
            Volver al inicio
          </a>
          <a href="/introduccion" className="zidigo-404__btn zidigo-404__btn--ghost">
            <Icon name="circle-info" />
            Introducción
          </a>
        </div>
      </div>
    </main>
  );
}
