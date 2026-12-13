"use client";
import { useState, useRef } from 'react';
import {
  MATERIAL_GRADES,
  calculateArea,
  calculatePieceWeight,
  kgToPieces,
  piecesToKg,
  kgToMetres,
  metresToKg,
  rollArea,
} from './towel-convert';

const CORRECT_PASSWORD = "8447";

function PasswordGate({ onUnlock }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (value === CORRECT_PASSWORD) {
      onUnlock();
    } else {
      setError(true);
      setShake(true);
      setValue('');
      setTimeout(() => setShake(false), 600);
    }
  }

  return (
    <div style={{
      minHeight: '70vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      background: 'linear-gradient(#D8D3C6 1px, transparent 1px) 0 0/100% 28px,' +
        'linear-gradient(90deg,#D8D3C6 1px,transparent 1px) 0 0/28px 100%,' +
        '#EDEAE2',
    }}>
      <div style={{
        background: '#FAF9F5',
        border: '1px solid #20211F',
        boxShadow: '4px 4px 0 rgba(32,33,31,0.12)',
        padding: '40px 36px',
        maxWidth: '360px',
        width: '100%',
        animation: shake ? 'shakeGate 0.5s ease' : 'none',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🔒</div>
          <h2 style={{
            fontFamily: 'ui-monospace,SFMono-Regular,"Roboto Mono",Consolas,monospace',
            fontSize: '13px',
            textTransform: 'uppercase',
            letterSpacing: '.1em',
            color: '#20211F',
            margin: '0 0 6px',
          }}>Towel Converter</h2>
          <p style={{
            fontFamily: 'ui-monospace,SFMono-Regular,"Roboto Mono",Consolas,monospace',
            fontSize: '10.5px',
            color: '#5B5C56',
            margin: 0,
          }}>Internal use · Visanix Impex</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '14px' }}>
            <label style={{
              display: 'block',
              fontFamily: 'ui-monospace,SFMono-Regular,"Roboto Mono",Consolas,monospace',
              fontSize: '10.5px',
              color: '#5B5C56',
              textTransform: 'uppercase',
              letterSpacing: '.06em',
              marginBottom: '5px',
            }}>Access Code</label>
            <input
              type="password"
              value={value}
              onChange={e => { setValue(e.target.value); setError(false); }}
              autoFocus
              placeholder="Enter password"
              style={{
                width: '100%',
                padding: '10px',
                border: error ? '1px solid #8B3B2A' : '1px solid #20211F',
                background: '#FAF9F5',
                fontFamily: 'ui-monospace,SFMono-Regular,"Roboto Mono",Consolas,monospace',
                fontSize: '16px',
                color: '#20211F',
                borderRadius: '2px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
            {error && (
              <p style={{
                fontFamily: 'ui-monospace,SFMono-Regular,"Roboto Mono",Consolas,monospace',
                fontSize: '10px',
                color: '#8B3B2A',
                margin: '5px 0 0',
              }}>Incorrect password. Try again.</p>
            )}
          </div>
          <button type="submit" style={{
            width: '100%',
            padding: '10px',
            background: '#A65A2E',
            color: '#FAF9F5',
            border: '1px solid #7C4220',
            fontFamily: 'ui-monospace,SFMono-Regular,"Roboto Mono",Consolas,monospace',
            fontSize: '11.5px',
            textTransform: 'uppercase',
            letterSpacing: '.05em',
            cursor: 'pointer',
            borderRadius: '2px',
          }}>Unlock →</button>
        </form>
      </div>
    </div>
  );
}

function QuickConverter() {
  const monoFont = 'ui-monospace,SFMono-Regular,"Roboto Mono",Consolas,monospace';
  const [productForm, setProductForm] = useState('piece'); // 'piece' or 'roll'
  const [materialIdx, setMaterialIdx] = useState(0);
  const [gsm, setGsm] = useState(300);
  const [mode, setMode] = useState('kg'); // 'kg' or 'pcs' for pieces; 'kg' or 'len' for rolls
  const [inputVal, setInputVal] = useState(1);
  
  // Piece dimensions
  const [lengthCm, setLengthCm] = useState(40);
  const [widthCm, setWidthCm] = useState(40);
  
  // Roll dimensions
  const [rollWidthCm, setRollWidthCm] = useState(150);

  const material = MATERIAL_GRADES[materialIdx];

  let resultVal = '—', resultUnit = '', resultSub = '', mainResult = 0;

  if (productForm === 'piece') {
    const area = calculateArea(lengthCm, widthCm);
    const pieceWeight = calculatePieceWeight(gsm, area);

    if (mode === 'kg') {
      const pieces = kgToPieces(inputVal, pieceWeight);
      const wholePieces = Math.floor(pieces);
      resultVal = pieces.toFixed(2);
      resultUnit = 'pieces';
      resultSub = `${inputVal} kg  ·  ${gsm} GSM  ·  ${lengthCm}×${widthCm} cm  ·  ${pieceWeight.toFixed(1)} g/pc`;
      mainResult = pieces;
    } else {
      const kg = piecesToKg(inputVal, pieceWeight);
      resultVal = kg.toFixed(3);
      resultUnit = 'kilograms';
      resultSub = `${inputVal.toFixed(2)} pieces  ·  ${gsm} GSM  ·  ${lengthCm}×${widthCm} cm  ·  ${pieceWeight.toFixed(1)} g/pc`;
      mainResult = kg;
    }
  } else {
    // Roll mode
    if (mode === 'kg') {
      const metres = kgToMetres(inputVal, gsm, rollWidthCm);
      const area = rollArea(metres, rollWidthCm);
      resultVal = metres.toFixed(3);
      resultUnit = 'metres';
      resultSub = `${inputVal} kg  ·  ${gsm} GSM  ·  width ${rollWidthCm} cm  ·  ${area.toFixed(2)} m²`;
      mainResult = metres;
    } else {
      const kg = metresToKg(inputVal, gsm, rollWidthCm);
      const area = rollArea(inputVal, rollWidthCm);
      resultVal = kg.toFixed(3);
      resultUnit = 'kilograms';
      resultSub = `${inputVal.toFixed(2)} m  ·  ${gsm} GSM  ·  width ${rollWidthCm} cm  ·  ${area.toFixed(2)} m²`;
      mainResult = kg;
    }
  }

  const fieldLabel = {
    display: 'block',
    fontFamily: monoFont,
    fontSize: '10.5px',
    color: '#5B5C56',
    textTransform: 'uppercase',
    letterSpacing: '.06em',
    marginBottom: '5px',
  };
  const fieldInput = {
    width: '100%',
    padding: '9px 10px',
    border: '1px solid #20211F',
    background: '#FAF9F5',
    fontFamily: monoFont,
    fontSize: '14px',
    color: '#20211F',
    borderRadius: '2px',
    boxSizing: 'border-box',
  };

  return (
    <div className="calc-panel">
      <h2 className="calc-panel-title">Quick convert — single item</h2>
      <div className="calc-quick-grid">
        <div>
          {/* Product form toggle */}
          <div style={{
            display: 'flex',
            border: '1px solid #20211F',
            borderRadius: '2px',
            overflow: 'hidden',
            marginBottom: '16px',
          }}>
            {[['piece', 'Finished piece'], ['roll', 'Fabric roll']].map(([val, label]) => (
              <button
                key={val}
                onClick={() => { setProductForm(val); setMode('kg'); setInputVal(1); }}
                style={{
                  flex: 1,
                  padding: '9px',
                  fontFamily: monoFont,
                  fontSize: '11.5px',
                  textTransform: 'uppercase',
                  letterSpacing: '.05em',
                  border: 'none',
                  cursor: 'pointer',
                  background: productForm === val ? '#20211F' : '#FAF9F5',
                  color: productForm === val ? '#FAF9F5' : '#5B5C56',
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Mode toggle */}
          <div style={{
            display: 'flex',
            border: '1px solid #20211F',
            borderRadius: '2px',
            overflow: 'hidden',
            marginBottom: '16px',
          }}>
            {productForm === 'piece' ? (
              <>
                {[['kg', 'kg → pieces'], ['pcs', 'pieces → kg']].map(([val, label]) => (
                  <button key={val} onClick={() => { setMode(val); setInputVal(1); }} style={{
                    flex: 1, padding: '9px', fontFamily: monoFont, fontSize: '11.5px', textTransform: 'uppercase',
                    letterSpacing: '.05em', border: 'none', cursor: 'pointer',
                    background: mode === val ? '#20211F' : '#FAF9F5',
                    color: mode === val ? '#FAF9F5' : '#5B5C56',
                  }}>{label}</button>
                ))}
              </>
            ) : (
              <>
                {[['kg', 'kg → metres'], ['len', 'metres → kg']].map(([val, label]) => (
                  <button key={val} onClick={() => { setMode(val); setInputVal(1); }} style={{
                    flex: 1, padding: '9px', fontFamily: monoFont, fontSize: '11.5px', textTransform: 'uppercase',
                    letterSpacing: '.05em', border: 'none', cursor: 'pointer',
                    background: mode === val ? '#20211F' : '#FAF9F5',
                    color: mode === val ? '#FAF9F5' : '#5B5C56',
                  }}>{label}</button>
                ))}
              </>
            )}
          </div>

          {/* Material grade */}
          <div style={{ marginBottom: '14px' }}>
            <label style={fieldLabel}>Material / Grade</label>
            <select value={materialIdx} onChange={e => { setMaterialIdx(parseInt(e.target.value)); setGsm(MATERIAL_GRADES[parseInt(e.target.value)].defaultGsm); }} style={fieldInput}>
              {MATERIAL_GRADES.map((m, i) => (
                <option key={i} value={i}>{m.name}</option>
              ))}
            </select>
          </div>

          {/* GSM */}
          <div style={{ marginBottom: '14px' }}>
            <label style={fieldLabel}>GSM (g/m²)</label>
            {materialIdx < 2 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(50px, 1fr))', gap: '4px', marginBottom: '8px' }}>
                {MATERIAL_GRADES[materialIdx].gsmPresets.map(gsmVal => (
                  <button key={gsmVal} onClick={() => setGsm(gsmVal)} style={{
                    padding: '6px 8px',
                    fontFamily: monoFont,
                    fontSize: '11px',
                    border: gsm === gsmVal ? '2px solid #A65A2E' : '1px solid #D8D3C6',
                    background: gsm === gsmVal ? '#FAF9F5' : '#EDEAE2',
                    cursor: 'pointer',
                    borderRadius: '2px',
                    fontWeight: gsm === gsmVal ? '700' : '400',
                  }}>
                    {gsmVal}
                  </button>
                ))}
              </div>
            )}
            <input type="number" step="1" value={gsm} onChange={e => setGsm(parseFloat(e.target.value) || 0)} style={fieldInput} />
          </div>

          {/* Dimensions */}
          {productForm === 'piece' ? (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                <div>
                  <label style={fieldLabel}>Length (cm)</label>
                  <input type="number" step="0.1" value={lengthCm} onChange={e => setLengthCm(parseFloat(e.target.value) || 0)} style={fieldInput} />
                </div>
                <div>
                  <label style={fieldLabel}>Width (cm)</label>
                  <input type="number" step="0.1" value={widthCm} onChange={e => setWidthCm(parseFloat(e.target.value) || 0)} style={fieldInput} />
                </div>
              </div>
            </>
          ) : (
            <div style={{ marginBottom: '14px' }}>
              <label style={fieldLabel}>Roll width (cm)</label>
              <input type="number" step="1" value={rollWidthCm} onChange={e => setRollWidthCm(parseFloat(e.target.value) || 0)} style={fieldInput} />
            </div>
          )}

          {/* Input value */}
          <div style={{ marginBottom: '14px' }}>
            <label style={fieldLabel}>
              {productForm === 'piece' ? (mode === 'kg' ? 'Weight (kg)' : 'Pieces') : (mode === 'kg' ? 'Weight (kg)' : 'Length (metres)')}
            </label>
            <input type="number" step="0.01" value={inputVal} onChange={e => setInputVal(parseFloat(e.target.value) || 0)} style={fieldInput} />
          </div>
        </div>

        <div>
          {/* Result box */}
          <div style={{
            background: '#20211F',
            color: '#FAF9F5',
            padding: '20px',
            borderRadius: '3px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            gap: '6px',
            minHeight: '110px',
          }}>
            <div style={{ fontFamily: monoFont, fontSize: '34px', fontWeight: '700', letterSpacing: '.01em' }}>
              {resultVal}
            </div>
            <div style={{ fontFamily: monoFont, fontSize: '12px', color: '#C9BFA8', textTransform: 'uppercase', letterSpacing: '.1em' }}>
              {resultUnit}
            </div>
            <div style={{ fontFamily: monoFont, fontSize: '10px', color: '#8B8577', marginTop: '4px', lineHeight: '1.4' }}>
              {resultSub}
            </div>
            <div style={{ fontFamily: monoFont, fontSize: '9px', color: '#7C6B4A', marginTop: '8px', borderTop: '1px solid #3D3B36', paddingTop: '6px' }}>
              ±5% nominal range
            </div>
          </div>

          {/* Equivalents grid */}
          <div style={{ marginTop: '12px' }}>
            {productForm === 'piece' && (
              <>
                <div style={{ fontFamily: monoFont, fontSize: '9.5px', color: '#5B5C56', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '6px' }}>
                  Piece equivalents
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', marginBottom: '10px' }}>
                  {(() => {
                    const area = calculateArea(lengthCm, widthCm);
                    const pieceWeight = calculatePieceWeight(gsm, area);
                    const piecesPerKg = kgToPieces(1, pieceWeight);
                    const wholePieces = Math.floor(piecesPerKg);
                    const dozens = piecesPerKg / 12;
                    const piecesInKg = piecesPerKg;
                    const weightPerOz = (pieceWeight / 28.35).toFixed(2);
                    return [
                      { label: 'Exact', val: piecesPerKg.toFixed(2) },
                      { label: 'Whole', val: wholePieces },
                      { label: 'Dozens', val: dozens.toFixed(2) },
                      { label: 'per kg', val: piecesInKg.toFixed(2) },
                      { label: 'g/piece', val: pieceWeight.toFixed(1) },
                      { label: 'oz/piece', val: weightPerOz },
                    ].map(({ label, val }) => (
                      <div key={label} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        background: '#FAF9F5',
                        border: '1px solid #D8D3C6',
                        padding: '5px 8px',
                        borderRadius: '2px',
                      }}>
                        <span style={{ fontFamily: monoFont, fontSize: '9px', color: '#5B5C56', textTransform: 'uppercase', letterSpacing: '.06em' }}>
                          {label}
                        </span>
                        <span style={{ fontFamily: monoFont, fontSize: '12px', fontWeight: '700', color: '#20211F' }}>
                          {val}
                        </span>
                      </div>
                    ));
                  })()}
                </div>
              </>
            )}

            {/* Area equivalents for pieces */}
            {productForm === 'piece' && (
              <>
                <div style={{ fontFamily: monoFont, fontSize: '9.5px', color: '#5B5C56', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '6px' }}>
                  Area equivalents (per piece)
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', marginBottom: '10px' }}>
                  {(() => {
                    const area = calculateArea(lengthCm, widthCm);
                    const areaFt2 = area * 10.764;
                    const areaYd2 = area * 1.196;
                    return [
                      { label: 'm²', val: area.toFixed(4) },
                      { label: 'sq ft', val: areaFt2.toFixed(3) },
                      { label: 'sq yd', val: areaYd2.toFixed(4) },
                    ].map(({ label, val }) => (
                      <div key={label} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        background: '#FAF9F5',
                        border: '1px solid #D8D3C6',
                        padding: '5px 8px',
                        borderRadius: '2px',
                      }}>
                        <span style={{ fontFamily: monoFont, fontSize: '9px', color: '#5B5C56', textTransform: 'uppercase', letterSpacing: '.06em' }}>
                          {label}
                        </span>
                        <span style={{ fontFamily: monoFont, fontSize: '12px', fontWeight: '700', color: '#20211F' }}>
                          {val}
                        </span>
                      </div>
                    ));
                  })()}
                </div>
              </>
            )}

            {/* Length equivalents for rolls */}
            {productForm === 'roll' && mode === 'kg' && (
              <>
                <div style={{ fontFamily: monoFont, fontSize: '9.5px', color: '#5B5C56', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '6px' }}>
                  Length equivalents
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', marginBottom: '10px' }}>
                  {(() => {
                    const metres = kgToMetres(inputVal, gsm, rollWidthCm);
                    const yards = metres * 1.09361;
                    const feet = metres * 3.28084;
                    const inches = metres * 39.3701;
                    return [
                      { label: 'm', val: metres.toFixed(3) },
                      { label: 'yd', val: yards.toFixed(3) },
                      { label: 'ft', val: feet.toFixed(2) },
                      { label: 'inch', val: inches.toFixed(1) },
                    ].map(({ label, val }) => (
                      <div key={label} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        background: '#FAF9F5',
                        border: '1px solid #D8D3C6',
                        padding: '5px 8px',
                        borderRadius: '2px',
                      }}>
                        <span style={{ fontFamily: monoFont, fontSize: '9px', color: '#5B5C56', textTransform: 'uppercase', letterSpacing: '.06em' }}>
                          {label}
                        </span>
                        <span style={{ fontFamily: monoFont, fontSize: '12px', fontWeight: '700', color: '#20211F' }}>
                          {val}
                        </span>
                      </div>
                    ));
                  })()}
                </div>
              </>
            )}

            {/* Weight equivalents */}
            <div style={{ fontFamily: monoFont, fontSize: '9.5px', color: '#5B5C56', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '6px' }}>
              Weight equivalents
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
              {(() => {
                let kg = mainResult;
                if (productForm === 'piece' && mode === 'pcs') {
                  const area = calculateArea(lengthCm, widthCm);
                  const pieceWeight = calculatePieceWeight(gsm, area);
                  kg = piecesToKg(inputVal, pieceWeight);
                } else if (productForm === 'roll' && mode === 'len') {
                  kg = metresToKg(inputVal, gsm, rollWidthCm);
                }
                const g = kg * 1000;
                const lbs = kg * 2.20462;
                const oz = kg * 35.274;
                return [
                  { label: 'g', val: g.toFixed(1) },
                  { label: 'kg', val: kg.toFixed(3) },
                  { label: 'lbs', val: lbs.toFixed(3) },
                  { label: 'oz', val: oz.toFixed(2) },
                ].map(({ label, val }) => (
                  <div key={label} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    background: '#FAF9F5',
                    border: '1px solid #D8D3C6',
                    padding: '5px 8px',
                    borderRadius: '2px',
                  }}>
                    <span style={{ fontFamily: monoFont, fontSize: '9px', color: '#5B5C56', textTransform: 'uppercase', letterSpacing: '.06em' }}>
                      {label}
                    </span>
                    <span style={{ fontFamily: monoFont, fontSize: '12px', fontWeight: '700', color: '#20211F' }}>
                      {val}
                    </span>
                  </div>
                ));
              })()}
            </div>
          </div>
        </div>
      </div>
      <p style={{ fontFamily: monoFont, fontSize: '10px', color: '#5B5C56', marginTop: '10px', lineHeight: '1.6' }}>
        GSM is nominal. Actual weight varies about ±5–10% by supplier, pile, stitching/hemming and moisture. Choose &apos;Custom&apos; and enter the supplier&apos;s tested GSM for precise quotes.
      </p>
    </div>
  );
}

export default function TowelConverterClient() {
  const [unlocked, setUnlocked] = useState(false);

  if (!unlocked) {
    return <PasswordGate onUnlock={() => setUnlocked(true)} />;
  }

  return (
    <div className="calc-bg">
      <div className="calc-sheet">
        <header className="calc-header">
          <div>
            <h1>Weight ⇄ Pieces Converter</h1>
            <div className="calc-tag">TOWELS / MICROFIBRE — FINISHED PIECE · FABRIC ROLL</div>
          </div>
          <div className="calc-doc-meta">
            Visanix Impex<br />ref: internal conversion sheet
          </div>
        </header>
        <QuickConverter />
      </div>
    </div>
  );
}
