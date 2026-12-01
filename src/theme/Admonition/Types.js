import React from 'react';
import DefaultAdmonitionTypes from '@theme-original/Admonition/Types';
import AdmonitionLayout from '@theme/Admonition/Layout';
import { useColorMode } from '@docusaurus/theme-common';
import useBaseUrl from '@docusaurus/useBaseUrl';
import LightIcon from '@site/static/img/OS_logo_no_text_square.svg';
import DarkIcon from '@site/static/img/OS_logo_no_text_square_dark_mode.svg';

function MyCustomIcon() {
  const { colorMode } = useColorMode();
  const IconComponent = colorMode === 'dark' ? DarkIcon : LightIcon;

  return <IconComponent />;
}

function GuideAdmonition(props) {
  return (
    <AdmonitionLayout
      {...props}
      type="guide"
      icon={<MyCustomIcon />}
      title={props.title || 'Guide'}
    >
      {props.children}
    </AdmonitionLayout>
  );
}

const AdmonitionTypes = {
  ...DefaultAdmonitionTypes,
  'guide': GuideAdmonition, // Maps :::guide to your component
};

export default AdmonitionTypes;