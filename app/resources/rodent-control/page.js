import ResourceDetail from '../ResourceDetail';

const resource = {
  file: encodeURI('/مكافحة القوارض.jpg'),
  type: 'image',
  downloadName: 'Rodent Control.jpg',
  translations: {
    en: {
      title: 'Rodent Control Poster',
      description: 'Key actions to limit rodent infestations in displacement sites.',
    },
    ar: {
      title: 'مكافحة القوارض',
      description: 'إرشادات سريعة للحد من انتشار القوارض في مواقع النزوح.',
    },
  },
};

export default function RodentControlPage() {
  return <ResourceDetail resource={resource} />;
}
