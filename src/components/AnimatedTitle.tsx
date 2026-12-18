/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { ReactNode, useEffect, useRef, useState } from 'react';

interface AnimatedTitleProps {
  children: ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'span';
}

export default function AnimatedTitle({ children, className = '', as: Component = 'h2' }: AnimatedTitleProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '-8% 0px -8% 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  let wordCounter = 0;

  const renderChildren = (node: ReactNode): ReactNode => {
    if (typeof node === 'string') {
      const words = node.split(' ');
      return words.map((word, wordIndex) => {
        if (word === '') return null;
        const delayMs = Math.min(wordCounter * 45, 450);
        wordCounter += 1;

        return (
          <React.Fragment key={wordIndex}>
            <span
              className="inline-block whitespace-nowrap overflow-hidden pb-[0.22em] mb-[-0.22em] pt-[0.1em] mt-[-0.1em] pr-[0.08em] mr-[-0.08em] align-bottom"
              style={{ lineBreak: 'anywhere' }}
            >
              <span
                className="animated-title-word"
                style={{ transitionDelay: `${delayMs}ms` }}
              >
                {word}
              </span>
            </span>
            {wordIndex < words.length - 1 && <span className="inline-block">&nbsp;</span>}
          </React.Fragment>
        );
      });
    }

    if (React.isValidElement<{ children?: ReactNode }>(node)) {
      const childrenWithAnimation = renderChildren(node.props.children);
      return React.cloneElement(node, {
        ...node.props,
        key: node.key || undefined,
        children: childrenWithAnimation,
      });
    }

    if (Array.isArray(node)) {
      return node.map((child, index) => <React.Fragment key={index}>{renderChildren(child)}</React.Fragment>);
    }

    return node;
  };

  return (
    <Component className={className}>
      <span
        ref={ref}
        className={`inline-block w-full ${visible ? 'animated-title-visible' : ''}`}
      >
        {renderChildren(children)}
      </span>
    </Component>
  );
}
