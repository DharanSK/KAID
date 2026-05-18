/* eslint-disable */
/* KAID — Landing page (full).
   Composes: Header · Split hero · Manifesto · Collection teaser ·
             Runway schedule · Lookbook teaser · Atelier strip · Footer.
   Tweak panel exposes hero variants and brand options. */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "look": "w2-twilight",
  "imageSide": "right",
  "headline": "royalty",
  "logoStyle": "typographic",
  "showMeta": true
}/*EDITMODE-END*/;

const App = () => {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  return (
    <div style={{ background: 'var(--kaid-void)', minHeight: '100vh', position: 'relative' }}>
      <HeaderBar logoStyle={t.logoStyle} />

      <SplitHero
        look={t.look}
        imageSide={t.imageSide}
        headline={t.headline}
        showMeta={t.showMeta}
      />

      <Manifesto />
      <CollectionTeaser />
      <RunwayBlock />
      <LookbookTeaser />
      <AtelierStrip />
      <SiteFooter />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Hero image" />
        <TweakSelect
          label="Look"
          value={t.look}
          options={[
            { value: 'w2-twilight',  label: 'Twilight — bronze ruffle' },
            { value: 'm4-cathedral', label: 'Cathedral — black coat' },
            { value: 'w4-satin',     label: 'Satin — ivory slip' },
            { value: 'm3-coat',      label: 'Coat — black flow' },
          ]}
          onChange={(v) => setTweak('look', v)}
        />
        <TweakRadio
          label="Image side"
          value={t.imageSide}
          options={['left', 'right']}
          onChange={(v) => setTweak('imageSide', v)}
        />

        <TweakSection label="Type" />
        <TweakSelect
          label="Headline"
          value={t.headline}
          options={[
            { value: 'royalty', label: 'Where royalty / meets the runway' },
            { value: 'dark',    label: 'Dress / the dark' },
            { value: 'silence', label: 'The silhouette / of silence' },
            { value: 'room',    label: 'Wear / the room' },
          ]}
          onChange={(v) => setTweak('headline', v)}
        />

        <TweakSection label="Brand" />
        <TweakRadio
          label="Logo"
          value={t.logoStyle}
          options={['typographic', 'ornate']}
          onChange={(v) => setTweak('logoStyle', v)}
        />
        <TweakToggle
          label="Hero meta + index"
          value={t.showMeta}
          onChange={(v) => setTweak('showMeta', v)}
        />
      </TweaksPanel>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
