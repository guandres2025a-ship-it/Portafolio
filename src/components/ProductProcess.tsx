const steps = ['Idea', 'UX', 'UI', 'Desarrollo', 'QA', 'Producto'];

export default function ProductProcess() {
  return (
    <section className="process-section" id="process" aria-labelledby="process-title">
      <div className="section-wrap">
        <div className="process-heading">
          <span className="eyebrow">Una mirada integral</span>
          <h2 id="process-title">Del primer planteamiento<br />a una experiencia cuidada.</h2>
        </div>
        <ol className="process-line">
          {steps.map((step, index) => <li key={step}><span className="process-index">0{index + 1}</span><span>{step}</span></li>)}
        </ol>
        <p className="process-note">Diseño + Desarrollo + Calidad</p>
      </div>
    </section>
  );
}