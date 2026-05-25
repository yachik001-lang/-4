const App = {
    data() {
        return {
            title: 'Конвертертация скорости',
            kmh: '',
            ms: ''
        }
    },
    methods: {
        changeKmh(event) {
            let val = event.target.value.replace(',', '.');
            this.kmh = val;

            if (val === '' || isNaN(val)) {
                this.ms = '';
            } else {
                // км в м
                this.ms = (Number(val) / 3.6).toFixed(2);
            }
        },
        changeMs(event) {
            let val = event.target.value.replace(',', '.');
            this.ms = val;

            if (val === '' || isNaN(val)) {
                this.kmh = '';
            } else {
                // м в км
                this.kmh = (Number(val) * 3.6).toFixed(2);
            }
        }
    }
}

Vue.createApp(App).mount('#app')