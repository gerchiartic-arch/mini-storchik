import styles from './App.module.css'

export default function App() {
  return (
    <main className='page'>
      <h1 className={styles.header}>MiniStorchik</h1>
      <p>Первый экран</p>
      <section className='apps'>
        <h3>Приложения</h3>
        <article className= {styles.article}>
          <h4>Приложения 1</h4>
          <p>приложения 1</p>
        </article>
        <article className= {styles.article}>
          <h4>Приложения 2</h4>
          <p>приложения 2</p>
        </article>
        <article className= {styles.article}>
          <h4>Приложения 3</h4>
          <p>приложения 3</p>
        </article>
        <article className= {styles.article}>
          <h4>Приложения 4</h4>
          <p>приложения 4</p>
        </article>
        <article className= {styles.article}>
          <h4>Приложения 5</h4>
          <p>приложения 5</p>
        </article>
      </section>
    </main>
  );
}
