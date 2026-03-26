<?php
return [
    'backend' => [
        'frontName' => 'admin'
    ],
    'cache' => [
        'graphql' => [
            'id_salt' => 'hlGStrbLEGJOurAsirsHe3ax4X2AHccR'
        ],
        'frontend' => [
            'default' => [
                'id_prefix' => '62f_'
            ],
            'page_cache' => [
                'id_prefix' => '62f_'
            ]
        ],
        'allow_parallel_generation' => false
    ],
    'remote_storage' => [
        'driver' => 'file'
    ],
    'checkout' => [
        'async' => 0,
        'deferred_total_calculating' => 0
    ],
    'queue' => [
        'consumers_wait_for_messages' => 1
    ],
    'db' => [
        'connection' => [
            'indexer' => [
                'host' => 'mysql',
                'dbname' => 'burnsco-prod',
                'username' => 'root',
                'password' => '',
                'model' => 'mysql4',
                'engine' => 'innodb',
                'initStatements' => 'SET NAMES utf8;',
                'active' => '1',
                'persistent' => null
            ],
            'default' => [
                'host' => 'mysql',
                'dbname' => 'burnsco-prod',
                'username' => 'root',
                'password' => '',
                'model' => 'mysql4',
                'engine' => 'innodb',
                'initStatements' => 'SET NAMES utf8;',
                'active' => '1',
                'driver_options' => [
                    1014 => false
                ]
            ]
        ],
        'table_prefix' => ''
    ],
    'crypt' => [
        'key' => 'f4bdff2b84fddcf197b7455287e34c01'
    ],
    'resource' => [
        'default_setup' => [
            'connection' => 'default'
        ]
    ],
    'x-frame-options' => 'SAMEORIGIN',
    'MAGE_MODE' => 'developer',
    'session' => [
        'save' => 'files'
    ],
    'lock' => [
        'provider' => 'db'
    ],
    'directories' => [
        'document_root_is_pub' => true
    ],
    'cache_types' => [
        'config' => 1,
        'layout' => 1,
        'block_html' => 0,
        'collections' => 1,
        'reflection' => 1,
        'db_ddl' => 1,
        'compiled_config' => 1,
        'eav' => 1,
        'customer_notification' => 1,
        'config_integration' => 1,
        'config_integration_api' => 1,
        'full_page' => 1,
        'target_rule' => 1,
        'config_webservice' => 1,
        'translate' => 1,
        'elasticsuite' => 1,
        'magewire' => 1,
        'hyva_checkout' => 1,
        'megamenu' => 0
    ],
    'downloadable_domains' => [
        'mee246.local',
        'mee245.local'
    ],
    'install' => [
        'date' => 'Mon, 17 Apr 2023 11:21:29 +0000'
    ],
    'db_logger' => [
        'output' => 'file',
        'log_everything' => 1,
        'query_time_threshold' => '0.001',
        'include_stacktrace' => 1
    ],
    'system' => [
        'default' => [
            'catalog' => [
                'search' => [
                    'engine' => 'elasticsuite',
                    'elasticsearch7_server_hostname' => 'opensearch',
                    'elasticsearch7_server_port' => '9200',
                    'elasticsearch7_index_prefix' => 'burnsco'
                ]
            ],
            'sales_email' => [
                'general' => [
                    'async_sending' => '1'
                ]
            ],
            'smile_elasticsuite_core_base_settings' => [
                'es_client' => [
                    'servers' => 'opensearch:9200',
                    'enable_https_mode' => 0,
                    'http_auth_user' => '',
                    'http_auth_pwd' => '',
                    'enable_http_auth' => false
                ],
                'indices_settings' => [
                    'alias' => 'burnsco',
                    'number_of_shards' => 1
                ]
            ],
            'payment' => [
                'stripe_payments' => [
                    'webhook_origin_check' => 0
                ]
            ],
            'dev' => [
                'debug' => [
                    'debug_logging' => 1
                ],
                'caching' => [
                    'cache_user_defined_attributes' => 1
                ],
                'grid' => [
                    'async_indexing' => 0
                ]
            ],
            'checkout' => [
                'async' => 0,
                'deferred_total_calculating' => 0
            ]
        ]
    ],
    'indexer' => [
        'batch_size' => [
            'cataloginventory_stock' => [
                'simple' => 200
            ],
            'catalog_category_product' => 666,
            'catalogsearch_fulltext' => [
                'partial_reindex' => 100,
                'mysql_get' => 500,
                'elastic_save' => 500
            ],
            'catalog_product_price' => [
                'simple' => 200,
                'default' => 500,
                'configurable' => 666
            ],
            'catalogpermissions_category' => 999,
            'inventory' => [
                'simple' => 210,
                'default' => 510,
                'configurable' => 616
            ]
        ]
    ]
];
