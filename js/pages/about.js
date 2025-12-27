export function renderAboutPage(root){
    root.innerHTML = `
        <main>
        <nav id="navbar">
            <h2>Logo</h2>
            <ul>
                <a href="">Home</a>
                <a href="">About us</a>
                <button id="btn-login">Sign Up</button>
            </ul>
        </nav>
        <!-- modal -->
                        <dialog id="modal">
                            <form>
                                <h2>Sign Up</h2>
                                <input type="email" placeholder="E-Mail">
                                <input type="text" placeholder="User">
                                <input type="password" placeholder="Password">
                                <div class="container-btn">
                                    <button id="btn-cerrar">Close</button>
                                    <button id="" type="submit">Sign Up</button>
                                </div>
                            </form>
                        </dialog>

        <div class="content">
            <aside>
                Aside
            </aside>
            
            <section>
                Section
            </section>
            <footer>
                Footer
            </footer>
        </div>
    </main>
    `;
}